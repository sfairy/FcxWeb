// 按业务域拆分为同包多文件，保持全部对外符号与行为不变。
// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
// 本文件为各模型生成的通用 CRUD 方法，DB 句柄见 db.go。
package models
