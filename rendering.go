package main

import "math/rand/v2"

func generateMatrix(width, height int) []byte {
	buffer := make([]byte, width * height * 4)

	for y := range height {
		for x := range width {
			idx := (y * width + x) * 4

			r, g, b := allRandom()

			buffer[idx] = r // R
			buffer[idx + 1] = g // G
			buffer[idx + 2] = b // B
			buffer[idx + 3] = uint8(255) // A (Opaque)
		}
	}

	return buffer
}

// R, G, B are the same random integer
func singleRandom() (uint8, uint8, uint8) {
	r := uint8(rand.IntN(256))
	return r, r, r
}

// R, G, B are different random integers
func allRandom() (uint8, uint8, uint8) {
	r := uint8(rand.IntN(256))
	g := uint8(rand.IntN(256))
	b := uint8(rand.IntN(256))

	return r, g, b
}