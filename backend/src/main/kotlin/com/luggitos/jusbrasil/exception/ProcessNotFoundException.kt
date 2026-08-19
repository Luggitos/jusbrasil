package com.luggitos.jusbrasil.exception

import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.ResponseStatus

@ResponseStatus(HttpStatus.NOT_FOUND)
class ProcessNotFoundException(
    errorMessage: String = "Process not found"
) : RuntimeException(errorMessage)