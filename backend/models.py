from sqlalchemy import Column, Integer, String
from database import Base


class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)
    nombres = Column(String(100), nullable=False)
    apellidos = Column(String(100), nullable=False)
    correo = Column(String(150), unique=True, index=True, nullable=False)
    telefono = Column(String(20), nullable=False)
    tipo_apoyo = Column(String(100), nullable=False)
    password = Column(String(255), nullable=False)
    rol = Column(String(50), default="voluntario")


class Actividad(Base):
    __tablename__ = "actividades"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(150), nullable=False)
    fecha = Column(String(50), nullable=False)
    hora = Column(String(50), nullable=False)
    cupos = Column(Integer, nullable=False)


class Inscripcion(Base):
    __tablename__ = "inscripciones"

    id = Column(Integer, primary_key=True, index=True)
    nombre_completo = Column(String(150), nullable=False)
    telefono = Column(String(20), nullable=False)
    actividad = Column(String(150), nullable=False)
    disponibilidad = Column(String(50), nullable=False)
    mensaje = Column(String(255), nullable=True)