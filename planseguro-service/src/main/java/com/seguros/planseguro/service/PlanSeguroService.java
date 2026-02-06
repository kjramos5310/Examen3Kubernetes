package com.seguros.planseguro.service;

import com.seguros.planseguro.model.PlanSeguro;
import com.seguros.planseguro.model.TipoPlan;
import com.seguros.planseguro.repository.PlanSeguroRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class PlanSeguroService {

    private final PlanSeguroRepository planSeguroRepository;

    public List<PlanSeguro> findAll() {
        return planSeguroRepository.findAll();
    }

    public Optional<PlanSeguro> findById(Long id) {
        return planSeguroRepository.findById(id);
    }

    public List<PlanSeguro> findByTipo(TipoPlan tipo) {
        return planSeguroRepository.findByTipo(tipo);
    }

    public PlanSeguro save(PlanSeguro planSeguro) {
        return planSeguroRepository.save(planSeguro);
    }

    public PlanSeguro update(Long id, PlanSeguro planDetails) {
        PlanSeguro plan = planSeguroRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan no encontrado con id: " + id));
        
        plan.setNombre(planDetails.getNombre());
        plan.setTipo(planDetails.getTipo());
        plan.setPrimaBase(planDetails.getPrimaBase());
        plan.setCoberturaMax(planDetails.getCoberturaMax());
        
        return planSeguroRepository.save(plan);
    }

    public void deleteById(Long id) {
        if (!planSeguroRepository.existsById(id)) {
            throw new RuntimeException("Plan no encontrado con id: " + id);
        }
        planSeguroRepository.deleteById(id);
    }

    public boolean existsById(Long id) {
        return planSeguroRepository.existsById(id);
    }
}
