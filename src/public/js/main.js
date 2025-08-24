document.addEventListener('DOMContentLoaded', () => {
  // Validación Bootstrap en el cliente
  (() => {
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
          console.warn('Formulario inválido: corrige los campos marcados');
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();

  // Helpers
  const pad2 = n => (n < 10 ? '0' + n : '' + n);
  const normalizeDateForInput = val => {
    if (!val) return '';
    if (val.includes('/')) {
      const [dd, mm, yyyy] = val.split(/[\/]/).map(s => s.trim());
      if (dd && mm && yyyy) return `${yyyy}-${pad2(+mm)}-${pad2(+dd)}`;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    const d = new Date(val);
    return isNaN(d) ? '' : `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
  };

  // DOM refs
  const modal = document.getElementById('modalForm');
  const form = document.getElementById('formEstudiante');
  const modalTitle = document.getElementById('modalTitle');

  const btnAgregar = document.getElementById('btnAgregar');
  const btnModificar = document.getElementById('btnModificar');
  const btnEliminar = document.getElementById('btnEliminar');
  const btnNuevo = document.getElementById('btnNuevo');

  const tabla = document.getElementById('tablaEstudiantes');


  if (!form || !modal) return;

  function setFormActionCreate() {
    form.action = '/estudiantes';
    form.method = 'post';

    btnAgregar.classList.remove('d-none');
    btnAgregar.setAttribute('formaction', '/estudiantes');
    btnAgregar.setAttribute('formmethod', 'post');

    btnModificar.classList.add('d-none');
    btnEliminar.classList.add('d-none');
  }

  function setFormActionUpdate(id) {
   
    form.action = `/estudiantes/${id}?_method=PUT`;
    form.method = 'post';

   
    btnAgregar.classList.remove('d-none');
    btnModificar.classList.remove('d-none');
    btnEliminar.classList.remove('d-none');

   
    btnAgregar.setAttribute('formaction', '/estudiantes');
    btnAgregar.setAttribute('formmethod', 'post');

    btnModificar.setAttribute('formaction', `/estudiantes/${id}?_method=PUT`);
    btnModificar.setAttribute('formmethod', 'post');
  }

  
  btnNuevo?.addEventListener('click', () => {
    modalTitle.textContent = 'Nuevo estudiante';
    setFormActionCreate();
    form.reset();
    form.classList.remove('was-validated');
    const hiddenId = document.getElementById('id_estudiante');
    if (hiddenId) hiddenId.value = '';
  });


  tabla?.addEventListener('click', ev => {
    const celda = ev.target.closest('.celda-click');
    const fila = ev.target.closest('tr');
    if (!celda || !fila) return;

    const celdas = fila.querySelectorAll('td');
    const id = celdas[0].textContent.trim();
    const carne = celdas[1].textContent.trim();
    const nombres = celdas[2].textContent.trim();
    const apellidos = celdas[3].textContent.trim();
    const telefono = celdas[4].textContent.trim();
    const correo = celdas[5].textContent.trim();
    const idTipo = celdas[6].getAttribute('data-id_tipo');
    const fechaTexto = celdas[7].textContent.trim();

    modalTitle.textContent = `Editar estudiante #${id}`;
    setFormActionUpdate(id);

    document.getElementById('id_estudiante').value = id;
    document.getElementById('carne').value = carne;
    document.getElementById('nombres').value = nombres;
    document.getElementById('apellidos').value = apellidos;
    document.getElementById('telefono').value = telefono;
    document.getElementById('correo_electronico').value = correo;
    document.getElementById('id_tipo_sangre').value = idTipo;
    document.getElementById('fecha_nacimiento').value = normalizeDateForInput(fechaTexto);

    const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modal);
    modalBootstrap.show();
  });

  
  btnEliminar?.addEventListener('click', () => {
    const id = document.getElementById('id_estudiante').value;
    if (!id) return;
    if (!confirm('¿Seguro que deseas eliminar este registro?')) return;
    form.action = `/estudiantes/${id}?_method=DELETE`;
    form.method = 'post';
    form.submit();
  });
});
