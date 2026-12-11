#include <iostream>


using namespace std;

void Attack(int& hp, int attack, string characterName, string attackerName){
    hp = hp - attack;
    if(hp < 0) { hp = 0; }
    std::cout << attackerName << " attacked " << characterName << "\n";
    std::cout << "Attacked: " << attack << "\n";
    std::cout << characterName << " remained: " << hp << " HP\n";
    if(hp <= 0){
        std::cout << "\n\n";
        std::cout << "\033[31m" << characterName << " was left dead\033[0m\n";
        std::cout << "\033[32m" << attackerName << " become a winner\033[0m\n";
    }

}
void Heal(int& hp,int potion,string characterName){
        hp+=potion;
        std::cout << "\033[32m" << characterName << " was healed.\033[0m\n";
}

int main()
{
    // Player1
    string Gracz1 = "Player1";
    int g1Atack = 10;
    int g1HP = 160;
    int potion = 2;
    // Player2
    string Gracz2 = "Player2";
    int g2Atack = 15;
    int g2HP = 150;
    // Option
    int option;

    while(g1HP > 0 && g2HP > 0){
        std::cout << "\n==========================================================================";
        std::cout << "\n\n";
        std::cout << "Take option 1 or 2 (1: Atack | 2: Heal): ";
        std::cin >> option;
        if (option == 1){
            if(g1HP >= 0 && g2HP >= 0){
                Attack(g2HP,g1Atack,Gracz2,Gracz1);
                std::cout << "\n\n";
                Attack(g1HP,g2Atack,Gracz1,Gracz2);
            }
        }
        else if(option == 2){
            if(potion > 0){
                potion -= 1;
                Heal(g1HP,20,Gracz1);
                Heal(g2HP,20,Gracz2);
                std::cout << "\n\n";
            }else{
                std::cout << "\033[31m" << "You don't have potion!\033[0m\n";
            }
        }
        else{
            std::cout << "\033[31m" << "\nWrong option!\033[0m\n";
        }
        std::cout << "\n==========================================================================";
    }
    return 0;
}
