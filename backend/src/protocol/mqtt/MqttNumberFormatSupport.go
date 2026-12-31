package mqtt

import "strconv"

func trimFloat(numericValue float64) string {
	return strconv.FormatFloat(numericValue, 'f', 6, 64)
}
