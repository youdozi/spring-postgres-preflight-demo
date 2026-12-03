package dev.youdozi.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class Demo {
    private final JdbcTemplate jdbc;
    public Demo(JdbcTemplate jdbc) { this.jdbc = jdbc; }
    @GetMapping("/item")
    public String item() { return jdbc.queryForObject("SELECT display_name FROM items WHERE id = 42", String.class); }
    public static void main(String[] args) { SpringApplication.run(Demo.class, args); }
}
