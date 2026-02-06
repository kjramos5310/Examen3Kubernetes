package com.seguros.poliza.client;

import com.seguros.poliza.dto.PlanSeguroDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Optional;

@Component
public class PlanSeguroClient {

    private final WebClient webClient;

    public PlanSeguroClient(@Value("${services.planseguro.url}") String planSeguroServiceUrl) {
        this.webClient = WebClient.builder()
                .baseUrl(planSeguroServiceUrl)
                .build();
    }

    public Optional<PlanSeguroDTO> getPlanById(Long id) {
        try {
            PlanSeguroDTO plan = webClient.get()
                    .uri("/api/planes/{id}", id)
                    .retrieve()
                    .bodyToMono(PlanSeguroDTO.class)
                    .block();
            return Optional.ofNullable(plan);
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    public boolean existsById(Long id) {
        try {
            Boolean exists = webClient.get()
                    .uri("/api/planes/exists/{id}", id)
                    .retrieve()
                    .bodyToMono(Boolean.class)
                    .block();
            return Boolean.TRUE.equals(exists);
        } catch (Exception e) {
            return false;
        }
    }
}
