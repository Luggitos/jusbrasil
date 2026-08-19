package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class JusBrasilApiResponseDTO(
    @JsonProperty("hits")
    val hits: HitsDTO
)
