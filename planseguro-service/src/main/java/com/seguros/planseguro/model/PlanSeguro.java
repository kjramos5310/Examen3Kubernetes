package com.seguros.planseguro.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "planes_seguro")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlanSeguro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre del plan es obligatorio")
    @Size(max = 100, message = "El nombre no puede exceder 100 caracteres")
    @Column(nullable = false)
    private String nombre;

    @NotNull(message = "El tipo de plan es obligatorio")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoPlan tipo;

    @NotNull(message = "La prima base es obligatoria")
    @Positive(message = "La prima base debe ser positiva")
    @Column(name = "prima_base", nullable = false, precision = 10, scale = 2)
    private BigDecimal primaBase;

    @NotNull(message = "La cobertura máxima es obligatoria")
    @Positive(message = "La cobertura máxima debe ser positiva")
    @Column(name = "cobertura_max", nullable = false, precision = 15, scale = 2)
    private BigDecimal coberturaMax;
}
