from sqlalchemy.orm import Session
import models
import schemas


def login_usuario(db: Session, correo: str, password: str):
    usuario = db.query(models.Usuario).filter(models.Usuario.correo == correo).first()

    if usuario and usuario.password == password:
        return usuario

    return None
# USUARIOS
def crear_usuario(db: Session, usuario: schemas.UsuarioCreate):
    nuevo_usuario = models.Usuario(
        nombres=usuario.nombres,
        apellidos=usuario.apellidos,
        correo=usuario.correo,
        telefono=usuario.telefono,
        tipo_apoyo=usuario.tipo_apoyo,
        password=usuario.password,
        rol="voluntario"
    )

    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario)
    return nuevo_usuario


def obtener_usuario_por_correo(db: Session, correo: str):
    return db.query(models.Usuario).filter(models.Usuario.correo == correo).first()


# ACTIVIDADES
def crear_actividad(db: Session, actividad: schemas.ActividadCreate):
    nueva_actividad = models.Actividad(**actividad.model_dump())
    db.add(nueva_actividad)
    db.commit()
    db.refresh(nueva_actividad)
    return nueva_actividad


def listar_actividades(db: Session):
    return db.query(models.Actividad).all()


def actualizar_actividad(db: Session, actividad_id: int, datos: schemas.ActividadCreate):
    actividad = db.query(models.Actividad).filter(models.Actividad.id == actividad_id).first()

    if actividad:
        actividad.nombre = datos.nombre
        actividad.fecha = datos.fecha
        actividad.hora = datos.hora
        actividad.cupos = datos.cupos
        db.commit()
        db.refresh(actividad)

    return actividad


def eliminar_actividad(db: Session, actividad_id: int):
    actividad = db.query(models.Actividad).filter(models.Actividad.id == actividad_id).first()

    if actividad:
        db.delete(actividad)
        db.commit()

    return actividad


# INSCRIPCIONES
def crear_inscripcion(db: Session, inscripcion: schemas.InscripcionCreate):
    nueva_inscripcion = models.Inscripcion(**inscripcion.model_dump())
    db.add(nueva_inscripcion)
    db.commit()
    db.refresh(nueva_inscripcion)
    return nueva_inscripcion


def listar_inscripciones(db: Session):
    return db.query(models.Inscripcion).all()

def eliminar_inscripcion(db: Session, inscripcion_id: int):
    inscripcion = db.query(models.Inscripcion).filter(
        models.Inscripcion.id == inscripcion_id
    ).first()

    if inscripcion:
        db.delete(inscripcion)
        db.commit()

    return {"mensaje": "Inscripción eliminada"}