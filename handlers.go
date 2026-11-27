package main

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func getHealth(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"status": "running"})
}

func getMatrixBytes(c *gin.Context) {
	width, err := strconv.Atoi(c.Query("width"))
	if err != nil || width < 1 || width > 1024 {
		width = 512
	}
	height, err := strconv.Atoi(c.Query("height"))
	if err != nil || height < 1 || height > 1024 {
		height = 512
	}

	buffer := generateMatrix(width, height)

	c.Header("Width", fmt.Sprint(width))
	c.Header("Height", fmt.Sprint(height))
	c.Data(http.StatusOK, "application/octet-stream", buffer)
}