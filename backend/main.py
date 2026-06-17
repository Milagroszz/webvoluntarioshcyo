from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException

import models
import schemas
import crud

from database import engine, Base, get_db

# Crear las tablas en la base de datos
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="API Emilia Rescata",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def inicio():
    return {"mensaje": "API Emilia Rescata funcionando"}


# ==========================
# USUARIOS
# ==========================

@app.post("/usuarios", response_model=schemas.UsuarioResponse)
def registrar_usuario(usuario: schemas.UsuarioCreate,
                       db: Session = Depends(get_db)):
    return crud.crear_usuario(db, usuario)


# ==========================
# ACTIVIDADES
# ==========================

@app.get("/actividades", response_model=list[schemas.ActividadResponse])
def obtener_actividades(db: Session = Depends(get_db)):
    return crud.listar_actividades(db)


@app.post("/actividades", response_model=schemas.ActividadResponse)
def crear_actividad(actividad: schemas.ActividadCreate,
                    db: Session = Depends(get_db)):
    return crud.crear_actividad(db, actividad)


@app.put("/actividades/{actividad_id}")
def editar_actividad(actividad_id: int,
                     actividad: schemas.ActividadCreate,
                     db: Session = Depends(get_db)):
    return crud.actualizar_actividad(db, actividad_id, actividad)


@app.delete("/actividades/{actividad_id}")
def eliminar_actividad(actividad_id: int,
                       db: Session = Depends(get_db)):
    return crud.eliminar_actividad(db, actividad_id)


# ==========================
# INSCRIPCIONES
# ==========================

@app.post("/inscripciones",
          response_model=schemas.InscripcionResponse)
def crear_inscripcion(inscripcion: schemas.InscripcionCreate,
                      db: Session = Depends(get_db)):
    return crud.crear_inscripcion(db, inscripcion)


@app.get("/inscripciones",
         response_model=list[schemas.InscripcionResponse])
def listar_inscripciones(db: Session = Depends(get_db)):
    return crud.listar_inscripciones(db)

@app.post("/login", response_model=schemas.UsuarioResponse)
def login(datos: schemas.LoginRequest, db: Session = Depends(get_db)):
    usuario = crud.login_usuario(db, datos.correo, datos.password)

    if not usuario:
        raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos")

    return usuario