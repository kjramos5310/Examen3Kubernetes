package com.seguros.poliza.service;

import com.seguros.poliza.client.ClienteClient;
import com.seguros.poliza.client.PlanSeguroClient;
import com.seguros.poliza.dto.ClienteDTO;
import com.seguros.poliza.dto.PlanSeguroDTO;
import com.seguros.poliza.dto.PolizaDTO;
import com.seguros.poliza.model.Poliza;
import com.seguros.poliza.repository.PolizaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class PolizaService {

    private final PolizaRepository polizaRepository;
    private final ClienteClient clienteClient;
    private final PlanSeguroClient planSeguroClient;

    public List<PolizaDTO> findAll() {
        return polizaRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public Optional<PolizaDTO> findById(Long id) {
        return polizaRepository.findById(id)
                .map(this::toDTO);
    }

    public Optional<PolizaDTO> findByNumeroPoliza(String numeroPoliza) {
        return polizaRepository.findByNumeroPoliza(numeroPoliza)
                .map(this::toDTO);
    }

    public List<PolizaDTO> findByClienteId(Long clienteId) {
        return polizaRepository.findByClienteId(clienteId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PolizaDTO save(Poliza poliza) {
        // Validate that cliente exists
        if (!clienteClient.existsById(poliza.getClienteId())) {
            throw new RuntimeException("Cliente no encontrado con id: " + poliza.getClienteId());
        }
        
        // Validate that plan exists
        if (!planSeguroClient.existsById(poliza.getPlanSeguroId())) {
            throw new RuntimeException("Plan de seguro no encontrado con id: " + poliza.getPlanSeguroId());
        }
        
        Poliza savedPoliza = polizaRepository.save(poliza);
        return toDTO(savedPoliza);
    }

    public PolizaDTO update(Long id, Poliza polizaDetails) {
        Poliza poliza = polizaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Póliza no encontrada con id: " + id));
        
        // Validate that cliente exists if changed
        if (!poliza.getClienteId().equals(polizaDetails.getClienteId())) {
            if (!clienteClient.existsById(polizaDetails.getClienteId())) {
                throw new RuntimeException("Cliente no encontrado con id: " + polizaDetails.getClienteId());
            }
        }
        
        // Validate that plan exists if changed
        if (!poliza.getPlanSeguroId().equals(polizaDetails.getPlanSeguroId())) {
            if (!planSeguroClient.existsById(polizaDetails.getPlanSeguroId())) {
                throw new RuntimeException("Plan de seguro no encontrado con id: " + polizaDetails.getPlanSeguroId());
            }
        }
        
        poliza.setNumeroPoliza(polizaDetails.getNumeroPoliza());
        poliza.setFechaInicio(polizaDetails.getFechaInicio());
        poliza.setFechaFin(polizaDetails.getFechaFin());
        poliza.setPrimaMensual(polizaDetails.getPrimaMensual());
        poliza.setEstado(polizaDetails.getEstado());
        poliza.setClienteId(polizaDetails.getClienteId());
        poliza.setPlanSeguroId(polizaDetails.getPlanSeguroId());
        
        Poliza updatedPoliza = polizaRepository.save(poliza);
        return toDTO(updatedPoliza);
    }

    public void deleteById(Long id) {
        if (!polizaRepository.existsById(id)) {
            throw new RuntimeException("Póliza no encontrada con id: " + id);
        }
        polizaRepository.deleteById(id);
    }

    private PolizaDTO toDTO(Poliza poliza) {
        PolizaDTO dto = new PolizaDTO();
        dto.setId(poliza.getId());
        dto.setNumeroPoliza(poliza.getNumeroPoliza());
        dto.setFechaInicio(poliza.getFechaInicio());
        dto.setFechaFin(poliza.getFechaFin());
        dto.setPrimaMensual(poliza.getPrimaMensual());
        dto.setEstado(poliza.getEstado());
        dto.setClienteId(poliza.getClienteId());
        dto.setPlanSeguroId(poliza.getPlanSeguroId());
        
        // Fetch cliente data
        clienteClient.getClienteById(poliza.getClienteId()).ifPresent(cliente -> {
            dto.setClienteNombres(cliente.getNombres());
            dto.setClienteIdentificacion(cliente.getIdentificacion());
            dto.setClienteEmail(cliente.getEmail());
        });
        
        // Fetch plan data
        planSeguroClient.getPlanById(poliza.getPlanSeguroId()).ifPresent(plan -> {
            dto.setPlanNombre(plan.getNombre());
            dto.setPlanTipo(plan.getTipo());
            dto.setPlanCoberturaMax(plan.getCoberturaMax());
        });
        
        return dto;
    }
}
