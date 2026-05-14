#include <iostream>
#include <cmath>

using namespace std;

bool isPrime(int n)
{
    if (n < 2)
        return false;

    for (int i = 2; i <= sqrt(n); i++)
    {
        if (n % i == 0)
            return false;
    }

    return true;
}

int main()
{
    int n;
    cout << "Введите N: ";
    cin >> n;

    int distance = 0;

    while (true)
    {
        if (isPrime(n - distance) || isPrime(n + distance))
        {
            cout << "Результат: " << distance << endl;
            break;
        }

        distance++;
    }

    return 0;
}