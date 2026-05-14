package main
import "fmt"

func main() {
    var N, x int
    
    fmt.Print("Введите N: ")
    fmt.Scan(&N)
    fmt.Printf("Введите %d чисел:\n", N)
    
    for i := 0; i < N; i++ {
        fmt.Scan(&x)
        if x >= 100 && x <= 999 && x/100 == x%10 {
            fmt.Println("Yes")
        } else {
            fmt.Println("No")
        }
    }
}