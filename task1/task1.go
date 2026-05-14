package main

import (
	"fmt"
	"math"
)

func isPrime(n int) bool {
	if n < 2 {
		return false
	}

	for i := 2; i <= int(math.Sqrt(float64(n))); i++ {
		if n%i == 0 {
			return false
		}
	}

	return true
}

func main() {
	var n int

	fmt.Print("Введите N: ")
	fmt.Scan(&n)

	distance := 0

	for {
		if isPrime(n-distance) || isPrime(n+distance) {
			fmt.Println("Результат:", distance)
			break
		}

		distance++
	}
}