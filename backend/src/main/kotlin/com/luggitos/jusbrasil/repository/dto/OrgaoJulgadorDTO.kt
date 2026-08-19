package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class OrgaoJulgadorDTO(
    var codigo: Int,
    var nome: String,

    @JsonProperty(value = "codigoMunicipioIBGE")
    var codigoMunicipio: Int
)
