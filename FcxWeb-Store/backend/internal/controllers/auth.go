package controllers

import (
	"errors"
	"net/http"

	"fcxweb/store/internal/service"
)

// AuthController 处理登录、注册与当前用户信息。
type AuthController struct {
	baseController
}

// Login 处理 POST /login，兼容 name/username 字段。
func (c *AuthController) Login() {
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	nameValue, _ := lookupCI(body, "name", "username", "user", "account")
	passwordValue, _ := lookupCI(body, "password", "passwd", "pwd")
	name := asString(nameValue)
	password := asString(passwordValue)
	user, token, err := Svc.Login(name, password)
	if err != nil {
		code := 1001
		if !errors.Is(err, service.ErrInvalidCredentials) {
			code = 1001
		}
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": code, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code": 1000,
		"msg":  "登录成功",
		"data": map[string]interface{}{
			"token": token,
			"user":  user,
		},
	})
}

// Register 处理 POST /register。
func (c *AuthController) Register() {
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	usernameValue, _ := lookupCI(body, "username", "name", "user")
	passwordValue, _ := lookupCI(body, "password", "passwd", "pwd")
	emailValue, _ := lookupCI(body, "email", "Email")
	welcomeValue, _ := lookupCI(body, "WelcomeCode", "welcomeCode", "welcome_code", "welcome")
	user, err := Svc.Register(asString(usernameValue), asString(passwordValue), asString(emailValue), asString(welcomeValue))
	if err != nil {
		code := 400
		switch {
		case errors.Is(err, service.ErrInvalidWelcomeCode):
			code = 1002
		case errors.Is(err, service.ErrUserExists):
			code = 1003
		}
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": code, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "注册成功", "data": map[string]interface{}{"user": user}})
}

// GetUserInfo 返回当前登录用户信息（GET/POST 均可用）。
func (c *AuthController) GetUserInfo() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{"code": 0, "data": map[string]interface{}{"user": user}})
}
