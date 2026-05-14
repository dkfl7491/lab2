#include <iostream>
using namespace std;

int main() {
    int N, V, d, fuel, refuels = 0;
    
    cout << "Введите N (количество планет): ";
    cin >> N;
    cout << "Введите V (ёмкость бака): ";
    cin >> V;
    cout << "Введите " << N-1 << " расстояний R: ";
    
    fuel = V;
    
    for (int i = 0; i < N-1; i++) {
        cin >> d;
        if (d > V) { cout << "θ" << endl; return 0; }
        if (fuel < d) { refuels++; fuel = V; }
        fuel -= d;
    }
    cout << refuels << endl;
}