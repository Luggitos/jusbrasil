package com.luggitos.jusbrasil.repository.dto

data class ProcessResponseDTO(
        var processId: String?,
        var score: Double,
        var source: SourceDTO?,
)
