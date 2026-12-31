package recipe

// ExecuteResult 配方批量执行结果（单个版本下发后的汇总）。
type ExecuteResult struct {
	Execution *Execution `json:"execution,omitempty"`
	Results   []Result   `json:"results,omitempty"`
	Success   bool       `json:"success"`
	Error     string     `json:"error,omitempty"`
}
