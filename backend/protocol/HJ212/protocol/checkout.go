// Package protocol —— ISMServer 逆向还原（checkout.go）。
package protocol

import (
	"fmt"
	"os"
)

// init 注册 HJ212 常用污染因子编码到中文名称的映射表。
func init() {
	initPollutantNames()
}

// pollutantNames HJ212-2017 表 C.2 污染因子编码 -> 中文名称。
var pollutantNames = map[string]string{
	"011":    "pH值",
	"012":    "化学需氧量",
	"013":    "溶解氧",
	"014":    "电导率",
	"015":    "浊度",
	"016":    "悬浮物",
	"017":    "总磷",
	"018":    "总氮",
	"019":    "氨氮",
	"020":    "氟化物",
	"021":    "挥发酚",
	"022":    "总氰化物",
	"023":    "硫化物",
	"024":    "砷",
	"025":    "汞",
	"026":    "铅",
	"027":    "镉",
	"028":    "铬",
	"051":    "流量",
	"052":    "温度",
	"053":    "压力",
	"161":    "烟度",
	"162":    "烟气含湿量",
	"163":    "烟气温度",
	"164":    "烟气压力",
	"165":    "流速",
	"231":    "二氧化硫",
	"232":    "一氧化氮",
	"233":    "二氧化氮",
	"234":    "一氧化碳",
	"235":    "二氧化碳",
	"236":    "臭氧",
	"237":    "颗粒物",
	"w01001": "水温",
	"w01009": "总铬",
	"w01010": "六价铬",
	"w01018": "PH值",
	"a21009": "化学需氧量",
	"a21019": "氨氮",
	"a05001": "实际水样体积",
}

// initPollutantNames 装载内置因子表：校验映射表非空并在为空时给出告警。
func initPollutantNames() {
	if len(pollutantNames) == 0 {
		fmt.Fprintln(os.Stderr, "hj212: warning: pollutant name table is empty")
	}
}

// PollutantName 返回污染因子编码对应的中文名称；未收录时原样返回编码。
func PollutantName(code string) string {
	if n, ok := pollutantNames[code]; ok {
		return n
	}
	return code
}

// IsKnownPollutant 判断因子编码是否为 HJ212 标准因子。
func IsKnownPollutant(code string) bool {
	_, ok := pollutantNames[code]
	return ok
}
