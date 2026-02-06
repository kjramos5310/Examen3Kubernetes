package com.seguros.poliza.controller;

import com.seguros.poliza.dto.PolizaDTO;
import com.seguros.poliza.model.Poliza;
import com.seguros.poliza.service.PolizaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/polizas")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PolizaController {

    private final PolizaService polizaService;

    @GetMapping
    public ResponseEntity<List<PolizaDTO>> getAllPolizas() {
        List<PolizaDTO> polizas = polizaService.findAll();
        return ResponseEntity.ok(polizas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PolizaDTO> getPolizaById(@PathVariable Long id) {
        return polizaService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/numero/{numeroPoliza}")
    public ResponseEntity<PolizaDTO> getPolizaByNumero(@PathVariable String numeroPoliza) {
        return polizaService.findByNumeroPoliza(numeroPoliza)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<PolizaDTO>> getPolizasByCliente(@PathVariable Long clienteId) {
        List<PolizaDTO> polizas = polizaService.findByClienteId(clienteId);
        return ResponseEntity.ok(polizas);
    }

    @PostMapping
    public ResponseEntity<?> createPoliza(@Valid @RequestBody Poliza poliza) {
        try {
            PolizaDTO savedPoliza = polizaService.save(poliza);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedPoliza);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePoliza(@PathVariable Long id, @Valid @RequestBody Poliza poliza) {
        try {
            PolizaDTO updatedPoliza = polizaService.update(id, poliza);
            return ResponseEntity.ok(updatedPoliza);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("no encontrada")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePoliza(@PathVariable Long id) {
        try {
            polizaService.deleteById(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
