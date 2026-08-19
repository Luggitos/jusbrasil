package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class MovimentosDTO(
    val codigo: Int,

    @JsonProperty("dataHora")
    val diaHora: String,

    val nome: String,
    val orgaoJulgador: OrgaoJulgadorMovimentoDTO
)