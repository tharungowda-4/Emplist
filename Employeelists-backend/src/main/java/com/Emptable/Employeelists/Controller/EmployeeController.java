package com.Emptable.Employeelists.Controller;

import com.Emptable.Employeelists.Model.Employee;
import com.Emptable.Employeelists.Service.EmployeeService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@NoArgsConstructor
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {

    @Autowired
    private EmployeeService service;

    @GetMapping("/") public List<Employee> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}") public Employee getOne(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping("/") public Employee add(@RequestBody Employee emp) {
        return service.save(emp);
    }

    @PutMapping("/{id}") public Employee update(@PathVariable Integer id, @RequestBody Employee emp) {
        emp.setId(id);
        return service.save(emp);
    }

    @DeleteMapping("/{id}") public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}
