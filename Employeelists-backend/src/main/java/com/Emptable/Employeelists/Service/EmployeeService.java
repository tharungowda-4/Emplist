package com.Emptable.Employeelists.Service;

import com.Emptable.Employeelists.Model.Employee;
import com.Emptable.Employeelists.Repository.EmployeeRepo;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeService {

    @Autowired
    private EmployeeRepo repo;

    public List<Employee> getAll() { return repo.findAll(); }
    public Employee getById(Integer id) { return repo.findById(id).orElse(null); }
    public Employee save(Employee emp) { return repo.save(emp); }
    public void delete(Integer id) { repo.deleteById(id); }
}
