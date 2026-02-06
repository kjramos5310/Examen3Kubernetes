package com.seguros.planseguro.repository;

import com.seguros.planseguro.model.PlanSeguro;
import com.seguros.planseguro.model.TipoPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlanSeguroRepository extends JpaRepository<PlanSeguro, Long> {
    
    List<PlanSeguro> findByTipo(TipoPlan tipo);
    
    List<PlanSeguro> findByNombreContainingIgnoreCase(String nombre);
}
