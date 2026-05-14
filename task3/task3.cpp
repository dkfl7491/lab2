#include <iostream>
using namespace std;

int main() {
    int N, x;
    
    cout << "Введите N: ";
    cin >> N;
    cout << "Введите " << N << " чисел:" << endl;
    
    for (int i = 0; i < N; i++) {
        cin >> x;
        if (x >= 100 && x <= 999 && x/100 == x%10)
            cout << "Yes" << endl;
        else
            cout << "No" << endl;
    }
}
