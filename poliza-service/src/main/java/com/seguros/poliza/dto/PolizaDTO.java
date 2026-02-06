package com.seguros.poliza.dto;

import com.seguros.poliza.model.EstadoPoliza;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PolizaDTO {
    private Long id;
    private String numeroPoliza;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private BigDecimal primaMensual;
    private EstadoPoliza estado;
    private Long clienteId;
    private Long planSeguroId;
    
    // Datos del cliente
    private String clienteNombres;
    private String clienteIdentificacion;
    private String clienteEmail;
    
    // Datos del plan
    private String planNombre;
    private String planTipo;
    private BigDecimal planCoberturaMax;
}
