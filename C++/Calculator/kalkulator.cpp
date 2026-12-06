#include <iostream>
#include <cmath>


using namespace std;



int main()
{
    double a;
    double b;
    char operation;
    double result;

    cout << "Write number A: ";
    cin >> a;
    cout << "\nWrite operator(+,-,*,/,^): ";
    cin >> operation;
    cout << "\nWrite number B: ";
    cin >> b;

    switch(operation){
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if(b != 0){
                result = a / b;
            }else{
                cout << "\nYou cannot divide by zero.";
            }
            break;
        case '^':
            result = pow(a, b);
            break;
        default:
            cout << "\nUnknown operation";
            break;
    }
    cout << "Result: " << a << operation << b << " = " << result << endl;

    return 0;
}
