package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class HitsDTO(
    @JsonProperty("max_score")
    val maxScore: Double,

    @JsonProperty("hits")
    val hits: List<HitDTO>
)
