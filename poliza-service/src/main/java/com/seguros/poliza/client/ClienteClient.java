package com.seguros.poliza.client;

import com.seguros.poliza.dto.ClienteDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Optional;

@Component
public class ClienteClient {

    private final WebClient webClient;

    public ClienteClient(@Value("${services.cliente.url}") String clienteServiceUrl) {
        this.webClient = WebClient.builder()
                .baseUrl(clienteServiceUrl)
                .build();
    }

    public Optional<ClienteDTO> getClienteById(Long id) {
        try {
            ClienteDTO cliente = webClient.get()
                    .uri("/api/clientes/{id}", id)
                    .retrieve()
                    .bodyToMono(ClienteDTO.class)
                    .block();
            return Optional.ofNullable(cliente);
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    public boolean existsById(Long id) {
        try {
            Boolean exists = webClient.get()
                    .uri("/api/clientes/exists/{id}", id)
                    .retrieve()
                    .bodyToMono(Boolean.class)
                    .block();
            return Boolean.TRUE.equals(exists);
        } catch (Exception e) {
            return false;
        }
    }
}
