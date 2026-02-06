package com.seguros.planseguro.controller;

import com.seguros.planseguro.model.PlanSeguro;
import com.seguros.planseguro.model.TipoPlan;
import com.seguros.planseguro.service.PlanSeguroService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/planes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PlanSeguroController {

    private final PlanSeguroService planSeguroService;

    @GetMapping
    public ResponseEntity<List<PlanSeguro>> getAllPlanes() {
        List<PlanSeguro> planes = planSeguroService.findAll();
        return ResponseEntity.ok(planes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlanSeguro> getPlanById(@PathVariable Long id) {
        return planSeguroService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/tipo/{tipo}")
    public ResponseEntity<List<PlanSeguro>> getPlanesByTipo(@PathVariable TipoPlan tipo) {
        List<PlanSeguro> planes = planSeguroService.findByTipo(tipo);
        return ResponseEntity.ok(planes);
    }

    @PostMapping
    public ResponseEntity<PlanSeguro> createPlan(@Valid @RequestBody PlanSeguro planSeguro) {
        PlanSeguro savedPlan = planSeguroService.save(planSeguro);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPlan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PlanSeguro> updatePlan(@PathVariable Long id, @Valid @RequestBody PlanSeguro planSeguro) {
        try {
            PlanSeguro updatedPlan = planSeguroService.update(id, planSeguro);
            return ResponseEntity.ok(updatedPlan);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlan(@PathVariable Long id) {
        try {
            planSeguroService.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/exists/{id}")
    public ResponseEntity<Boolean> existsById(@PathVariable Long id) {
        return ResponseEntity.ok(planSeguroService.existsById(id));
    }
}
