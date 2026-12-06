import sys
from PyQt6 import QtCore, QtWidgets
from timer import Ui_Dialog


def formatuj_czas(ms: int) -> str:
    dziesiate = (ms // 100) % 10
    sekundy = (ms // 1000) % 60
    minuty = ms // 60000
    return f"{minuty:02d}:{sekundy:02d}.{dziesiate}"


class TimerApp(QtWidgets.QDialog, Ui_Dialog):
    def __init__(self):
        super().__init__()
        self.setupUi(self)

        self.czas_ms = 0
        self.ostatnie_okrazenie_ms = 0

        self.tableWidget.setEditTriggers(
            QtWidgets.QAbstractItemView.EditTrigger.NoEditTriggers
        )
        self.StoperLabel.setText(formatuj_czas(0))

        self.timer = QtCore.QTimer(self)
        self.timer.setInterval(100)
        self.timer.timeout.connect(self.odswiez_czas)

        self.StartButton.clicked.connect(self.start_stopera)
        self.PauseButton.clicked.connect(self.pauzuj_stoper)
        self.ResetButton.clicked.connect(self.resetuj_stoper)
        self.RoundButton.clicked.connect(self.dodaj_okrazenie)

    def start_stopera(self):
        if not self.timer.isActive():
            self.timer.start()

    def pauzuj_stoper(self):
        if self.timer.isActive():
            self.timer.stop()

    def resetuj_stoper(self):
        self.timer.stop()
        self.czas_ms = 0
        self.ostatnie_okrazenie_ms = 0
        self.StoperLabel.setText(formatuj_czas(0))
        self.tableWidget.setRowCount(0)

    def dodaj_okrazenie(self):
        if self.czas_ms == 0:
            return

        czas_okrazenia = self.czas_ms - self.ostatnie_okrazenie_ms
        self.ostatnie_okrazenie_ms = self.czas_ms

        wiersz = self.tableWidget.rowCount()
        self.tableWidget.insertRow(wiersz)

        self.tableWidget.setItem(wiersz, 0, QtWidgets.QTableWidgetItem(str(wiersz + 1)))
        self.tableWidget.setItem(
            wiersz, 1, QtWidgets.QTableWidgetItem(formatuj_czas(czas_okrazenia))
        )
        self.tableWidget.setItem(
            wiersz, 2, QtWidgets.QTableWidgetItem(formatuj_czas(self.czas_ms))
        )
        self.tableWidget.scrollToBottom()

    def odswiez_czas(self):
        self.czas_ms += 100
        self.StoperLabel.setText(formatuj_czas(self.czas_ms))


if __name__ == "__main__":
    app = QtWidgets.QApplication(sys.argv)
    okno = TimerApp()
    okno.show()
    sys.exit(app.exec())