from pydantic import BaseModel
from typing import Optional


# USUARIOS
class UsuarioBase(BaseModel):
    nombres: str
    apellidos: str
    correo: str
    telefono: str
    tipo_apoyo: str


class UsuarioCreate(UsuarioBase):
    password: str


class UsuarioResponse(UsuarioBase):
    id: int
    rol: str

    class Config:
        from_attributes = True


class LoginRequest(BaseModel):
    correo: str
    password: str


# ACTIVIDADES
class ActividadBase(BaseModel):
    nombre: str
    fecha: str
    hora: str
    cupos: int


class ActividadCreate(ActividadBase):
    pass


class ActividadResponse(ActividadBase):
    id: int

    class Config:
        from_attributes = True


# INSCRIPCIONES
class InscripcionBase(BaseModel):
    nombre_completo: str
    telefono: str
    actividad: str
    disponibilidad: str
    mensaje: Optional[str] = None


class InscripcionCreate(InscripcionBase):
    pass


class InscripcionResponse(InscripcionBase):
    id: int

    class Config:
        from_attributes = True