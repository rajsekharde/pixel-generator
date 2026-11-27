package main

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {
	router := gin.Default()

	router.GET("/health", getHealth)
	router.GET("/matrix-bytes", getMatrixBytes)

	fs := http.FileServer(http.Dir("./frontend"))
	router.NoRoute(func(c *gin.Context) {
		fs.ServeHTTP(c.Writer, c.Request)
	})

	addr := ":8000"
	err := router.Run(addr)
	if err != nil {
		log.Fatal(err)
	}
}