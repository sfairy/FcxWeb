package mqtt

import "strconv"

func trimFloat(value float64) string {
	return strconv.FormatFloat(value, 'f', 6, 64)
}
