package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class HitDTO(
    @JsonProperty("_source")
    val source: SourceDTO
)
