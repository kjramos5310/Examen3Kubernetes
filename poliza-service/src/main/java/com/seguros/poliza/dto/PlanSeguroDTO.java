package com.seguros.poliza.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlanSeguroDTO {
    private Long id;
    private String nombre;
    private String tipo;
    private BigDecimal primaBase;
    private BigDecimal coberturaMax;
}
