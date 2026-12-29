
package com.mycomrade.mycomrade.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WelcomeController {

    @GetMapping("/api/welcome")
    public String welcome() {
        return "Hello! Welcome to MyComrade AI ❤️ Your safe space starts here.";
    }
}
