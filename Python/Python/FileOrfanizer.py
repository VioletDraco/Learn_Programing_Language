from pathlib import Path
import shutil

folder = Path.home() / "Downloads"

kategorie = {
    "Obrazy": [".jpg", ".png", ".gif"],
    "Dokumenty": [".pdf", ".docx", ".txt"],
    "Archiwa": [".zip", ".rar"],
}

for plik in folder.iterdir():
    if plik.is_file():
        cel = "Inne"
        for nazwa_folderu, rozszerzenia in kategorie.items():
            if plik.suffix.lower() in rozszerzenia:
                cel = nazwa_folderu
                break
        nowy_folder = folder / cel
        nowy_folder.mkdir(exist_ok=True)
        shutil.move(plik, nowy_folder / plik.name)