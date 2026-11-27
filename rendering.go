package main

import "math/rand/v2"

func generateMatrix(width, height int) []byte {
	buffer := make([]byte, width * height * 4)

	for y := range height {
		for x := range width {
			idx := (y * width + x) * 4

			// val := uint8((x + y) % 256)
			// rd := rand.IntN(256)
			r, g, b := singleRandom()
			a := uint8(255)

			buffer[idx] = r // R
			buffer[idx + 1] = g // G
			buffer[idx + 2] = b // B
			buffer[idx + 3] = a // A (Opaque)
		}
	}

	return buffer
}

func singleRandom() (uint8, uint8, uint8) {
	r := uint8(rand.IntN(256))
	return r, r, r
}