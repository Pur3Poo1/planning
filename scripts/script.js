const DBName = 'PuskInfo';
const DBVersion = 11;
const openRequest = indexedDB.open(DBName,DBVersion);
var db;

// Иерархия в объекте PuskInformationObj
var PuskInformationObj = {};
/*1*/   PuskInformationObj["Основной старт"]= {};
            PuskInformationObj["Основной старт"]["Время старта"] =[];
            PuskInformationObj["Основной старт"]["Дата старта"] =[];
            PuskInformationObj["Основной старт"]["dt ОТП(с)"] =[];
/*2*/   PuskInformationObj["Резервный старт"]= {};
            PuskInformationObj["Резервный старт"]["Время старта"] =[];
            PuskInformationObj["Резервный старт"]["Дата старта"] =[];
            PuskInformationObj["Резервный старт"]["dt ОТП(с)"] =[];
/*3*/   PuskInformationObj["Космодром"]= {};
            PuskInformationObj["Космодром"]["Наименование"] =[];
            PuskInformationObj["Космодром"]["Номер ПУ"] =[];
/*4*/   PuskInformationObj["РН"]= {};
            PuskInformationObj["РН"]["Тип"] =[];
            PuskInformationObj["РН"]["Заводской номер"] =[];
            PuskInformationObj["РН"]["Летный номер"] =[];
/*5*/   PuskInformationObj["РБ"]= {};
            PuskInformationObj["РБ"]["Тип"] =[];
            PuskInformationObj["РБ"]["Заводской номер"] =[];
            PuskInformationObj["РБ"]["Летный номер"] =[];
            PuskInformationObj["РБ"]["Усл. номер"] =[];
/*6*/   PuskInformationObj["КА"]= {};
            PuskInformationObj["КА"]["Тип"] =[];
            PuskInformationObj["КА"]["Летный номер"] =[];
/*7*/   PuskInformationObj["Детали"]= {};
            PuskInformationObj["Детали"]["Закзчик"] =[];
            PuskInformationObj["Детали"]["Цель запуска"] =[];
/*8*/   PuskInformationObj["Статус"]= {};
            PuskInformationObj["Статус"]["Выполнен"] =[];
// А всё!!
            
console.log('PuskInformationObj:',PuskInformationObj);//Вывод в консоль объекта "PuskInformationObj"

openRequest.onupgradeneeded = function(event){
    db = event.target.result;
    if (!db.objectStoreNames.contains(DBName)){
        db.createObjectStore(DBName, {keyPath: 'PuskID'});
        console.log('Хранилище PuskInfo с ключом PuskID создано');
    };
};

openRequest.onsuccess = function(event){
    db = event.target.result;
    console.log('Хранилище успешно открыто')
};

openRequest.onerror = function(event){
    console.log('Ошибка БД: ', event.target.errorCode);
};

// Сделать "Меню создания пуска" видимым
/*
document.getElementById("open-context-menu").onclick = OpenContextMenu;
function OpenContextMenu(){
	document.getElementById("creation-menu").style.display="flex";
}
*/
//Закрыть "меню создания" нажатиепм на крестик
document.getElementById("close-creation-menu").onclick = CloseContextMenu;
function CloseContextMenu(){
	document.getElementById("creation-menu").style.display="none";
}
// Очистка полей формы "меню создания" по нажатию клавишы "Отмена"
document.getElementById("creation-menu_cancel-pusk").onclick = CancelPusk;
function CancelPusk(){
    
                        /*1*/   
    document.getElementById("creation-menu_main-start_time-start").value = "";
    document.getElementById("creation-menu_main-start_date-start").value = "";
    document.getElementById("creation-menu_main-start_dt").value = "";
                        /*2*/   
    document.getElementById("creation-menu_backup-start_time-start").value = "";
    document.getElementById("creation-menu_backup-start_date-start").value = "";
    document.getElementById("creation-menu_backup-start_dt").value = "";
                        /*3*/   
    document.getElementById("creation-menu_spaceport_name").value = "";
    document.getElementById("creation-menu_spaceport_number").value = "";
                        /*4*/   
    document.getElementById("creation-menu_launch-vehicle_type").value = "";
    document.getElementById("creation-menu_launch-vehicle_serial-number").value = "";
    document.getElementById("creation-menu_launch-vehicle_flight-number").value = "";
                        /*5*/   
    document.getElementById("creation-menu_booster_type").value = "";
    document.getElementById("creation-menu_booster_serial-number").value = "";
    document.getElementById("creation-menu_booster_flght-number").value = "";
    document.getElementById("creation-menu_booster_reference-number").value = "";
                        /*6*/   
    document.getElementById("creation-menu_spacecraft_type").value = "";
    document.getElementById("creation-menu_spacecraft_fight-number").value = "";
                        /*7*/   
    document.getElementById("creation-menu_details_customer").value = "";
    document.getElementById("creation-menu_details_objective").value = "";
                        /*8*/   
    document.getElementById("creation-menu_switch").checked = false;
    document.getElementById("creation-menu_booster-checkbox").checked = false;
    const inputs = document.querySelectorAll("#creation-menu_booster_type, #creation-menu_booster_serial-number, #creation-menu_booster_flght-number, #creation-menu_booster_reference-number");
        inputs.forEach(input => {
            input.disabled = false// Блокируем/разблокируем поле
            input.closest("label").style.color =  "black"; // Делаем текст серым
        });
    console.log("поля очищены"); 
}

//открытие бокового меню для кнопки боковой панели 
const menuBtn1 = document.getElementById('side-bar_database');
menuBtn1.addEventListener('click', function(){
	document.getElementById('submenu1').classList.toggle('active');
});

document.addEventListener('click', function(event){
    if(!event.target.closest('#side-bar_database')&& (!event.target.closest('#submenu1'))){
        document.getElementById('submenu1').classList.remove('active');
    }
});

// Универсальная функция для открытия модального окна Update2
function openModal(modalId) {
    document.getElementById(modalId).style.display = "block";
    document.getElementById('submenu1').classList.remove('active');
};
// Универсальная функция для открытия модального окна нового типа Update4
function openModalType2(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.style.display = "block"; // Показываем модальное окно

    const selectedElementSpan = modal.querySelector(".selected-element span");
    let activeElement = modal.querySelector(".selection-element.active");

    if (!activeElement) {
        // Если активного элемента нет, выбираем первый selection-element
        activeElement = modal.querySelector(".selection-element");
        if (activeElement) {
            activeElement.classList.add("active");
        }
    }

    if (activeElement && selectedElementSpan) {
        // Получаем data-id и текстовое название активного элемента
        const selectedId = activeElement.dataset.id;
        const elementText = activeElement.textContent.trim();

        // Отображаем текст в selected-element
        selectedElementSpan.textContent = elementText;

        // Находим объект с настройками модального окна
        const modalConfig = modalsType2.find(modalConfig => modalConfig.modalId === modalId);

        if (modalConfig) {
            // Получаем сохранённые чекбоксы для данного элемента (по data-id!)
            const savedCheckboxes = modalConfig.selectionElements[selectedId] || [];

            // Вызываем обновление чекбоксов
            updateCheckboxes(modalConfig, selectedId);
        }
    }
}

// Универсалная функция для закрытия модального окна Update2
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}
function createNewRow(modalId,rowsPerPage){

    newRowData = '<tr data-id="0" data-status="0">'
    headers = document.querySelectorAll("#"+`${modalId}_table`+" > thead > tr > th").forEach((headerElement) => {
        newRowData += "<td class='"+headerElement.getAttribute('data-class')+"' data-name='"+headerElement.getAttribute('data-class')+"'>"+headerElement.getAttribute('data-inner')+"</td>"
    })
        newRowData += "</tr>"
    addNewRow(`${modalId}_table`,1,rowsPerPage,`${modalId}_total-records` , `${modalId}_pagination` , newRowData);
};
// Функция для обновления состояния чекбоксов в зависимости от выбранного элемента
function updateCheckboxes(modalConfig, selectedId) {
    // Сбрасываем все чекбоксы
    document.querySelectorAll(".selection-checkbox input").forEach(checkbox => {
        checkbox.checked = false;
    });

    // Если нет сохраненных данных для текущего selection-element, выходим
    if (!modalConfig.selectionElements[selectedId]) return;

    // Получаем список сохранённых чекбоксов
    const savedCheckboxes = modalConfig.selectionElements[selectedId];

    // Отмечаем чекбоксы, которые были сохранены
    document.querySelectorAll(".selection-checkbox").forEach(checkbox => {
        if (savedCheckboxes.includes(checkbox.dataset.id)) {
            checkbox.querySelector("input").checked = true;
        }
    });
}

const modals = [
    { modalId: "list-sr" , rowsPerPage: "5"},
    { modalId: "types-rts" , rowsPerPage: "10"},
    { modalId: "spaceports" , rowsPerPage: "5"},
    { modalId: "rts-operation-mods" , rowsPerPage: "5"},
    { modalId: "orbit-types" , rowsPerPage: "5"},
    { modalId: "control-points" , rowsPerPage: "10"},
    { modalId: "onboard-systems" , rowsPerPage: "10"},
    { modalId: "dynamic-operations" , rowsPerPage: "10"},
    { modalId: "list-of-commands" , rowsPerPage: "10"},
    { modalId: "list-nku-rb" , rowsPerPage: "5"},
    { modalId: "restrictions" , rowsPerPage: "5"},
    { modalId: "list-rn" , rowsPerPage: "5"},
    { modalId: "list-rb" , rowsPerPage: "5"}
];
//Новый объект под модлные окна тип2
const modalsType2 = [
    { modalId: "composition-rts-sr", selectionElements: { "23": ["101", "102"], "24": [], "25": ["112"] } },
    { modalId: "composition-bik-rb", selectionElements: {} },
    { modalId: "types-rkn", selectionElements: {} },
    { modalId: "means-kip-ksiso", selectionElements: {} },
    { modalId: "composition-kip-ksiso", selectionElements: {} },
    { modalId: "composition-nku-rb", selectionElements: {} },
    { modalId: "ground-means", selectionElements: {} }
];
// Для каждого элемента объекта привязка функций открытия и закрытия на событие клик Update2
// Привязка событий для модальных окон
function apllyButtonType2(modalId){
    document.getElementById(modalId).querySelectorAll('.selection-element').forEach((element) =>{
        console.log(element.getAttribute('data-id'));
    })
    
}
modalsType2.forEach((modalConfig) => {
    const modal = document.getElementById(modalConfig.modalId);

    const openButton = document.getElementById(`${modalConfig.modalId}_open`);
    const closeButton = document.getElementById(`${modalConfig.modalId}_close`);

    if (openButton) {
        openButton.addEventListener("click", () => openModalType2(modalConfig.modalId));
    };

    if (closeButton) {
        closeButton.addEventListener("click", () => closeModal(modalConfig.modalId));
    };


    if (!modal) return; // Если модального окна нет, пропускаем

    // Обработчик клика по selection-element
    modal.querySelectorAll(".selection-element").forEach(element => {
        element.addEventListener("click", function () {
            // Убираем "active" у всех selection-element и добавляем текущему
            modal.querySelectorAll(".selection-element").forEach(el => el.classList.remove("active"));
            this.classList.add("active");

            // Получаем data-id и текстовое название активного selection-element
            const selectedId = this.dataset.id;
            const selectedName = this.textContent.trim(); // Текстовое название

            // Обновляем отображение выбранного элемента
            modal.querySelector(".selected-element span").textContent = selectedName;

            // Обновляем чекбоксы
            updateCheckboxes(modalConfig, selectedId);
        });
    });

    // Обработчик клика по чекбоксам
    modal.querySelectorAll(".selection-checkbox input").forEach(checkbox => {
        checkbox.addEventListener("change", function () {
            // Получаем data-id активного selection-element
            const selectedName = modal.querySelector(".selected-element span").textContent;
            const selectedElement = [...modal.querySelectorAll(".selection-element")].find(el => el.textContent.trim() === selectedName);

            if (!selectedElement) return; // Если активного элемента нет, выходим

            const selectedId = selectedElement.dataset.id;

            // Создаём массив чекбоксов, если его ещё нет
            if (!modalConfig.selectionElements[selectedId]) {
                modalConfig.selectionElements[selectedId] = [];
            }

            const checkboxId = this.closest(".selection-checkbox").dataset.id;

            if (this.checked) {
                // Добавляем data-id чекбокса в массив, если его там ещё нет
                if (!modalConfig.selectionElements[selectedId].includes(checkboxId)) {
                    modalConfig.selectionElements[selectedId].push(checkboxId);
                }
            } else {
                // Убираем data-id чекбокса из массива
                modalConfig.selectionElements[selectedId] = modalConfig.selectionElements[selectedId].filter(id => id !== checkboxId);
            }
        });
    });
});


// Для каждого элемента объекта привязка функций открытия и закрытия на событие клик Update2
modals.forEach(({ modalId , rowsPerPage }) => {
    const openButton = document.getElementById(`${modalId}_open`);
    const createButton = document.getElementById(`${modalId}_create-new`);
    if (openButton) {
        openButton.addEventListener("click", () => openModal(modalId));
    }
    const closeButton = document.getElementById(`${modalId}_close`);
    if (closeButton) {
        closeButton.addEventListener("click", () => closeModal(modalId));
    }
    if (createButton){
        createButton.addEventListener("click", () => createNewRow(modalId, rowsPerPage));
    }
    // Пример инициализации для таблицы          Update
    setupPagination(`${modalId}_table`, `${modalId}_pagination`, rowsPerPage); 
    displayTable(`${modalId}_table`, 1, rowsPerPage);
    observeTableChanges(`${modalId}_table`, `${modalId}_pagination`, rowsPerPage, modalId);
    updateTotalRecords(`${modalId}_table`,`${modalId}_total-records`);

    const modal = document.getElementById(modalId);
    const table = document.getElementById(`${modalId}_table`);

    if (table) {
        // Подключение событий к чекбоксам
        const rows = table.querySelectorAll("tbody tr");
        rows.forEach(row => {
        const checkbox = row.querySelector('input[type="checkbox"]');
        if (checkbox) {
            checkbox.addEventListener("change", () => updateSelectedCount(modalId));
        }
        });

        // Кнопки в checkbox-menu
        const clearButton = modal.querySelector('[onclick="clearCheckboxMenu()"]');
        const copyButton = modal.querySelector('[onclick="copySelectedRows()"]');
        const deleteButton = modal.querySelector('[onclick="deleteSelectedRows(modalId)"]');

        if (clearButton) {
            clearButton.addEventListener("click", () => clearCheckboxMenu(modalId));
        }
        if (copyButton) {
            copyButton.addEventListener("click", () => copySelectedRows(modalId));
        }
        if (deleteButton) {
            deleteButton.addEventListener("click", () => deleteSelectedRows(modalId));
        }
    }
});
// Таблица РТС КИП
const СompositionRtsKipModal = 'composition-rts-kip';
//setupPagination(`${СompositionRtsKipModal}_table`, `${СompositionRtsKipModal}_pagination`, 3); 
//displayTable(`${СompositionRtsKipModal}_table`, 1, 3);
const openButtonСompositionRtsKip = document.getElementById(`${СompositionRtsKipModal}_open`);
const createButton = document.getElementById(`${СompositionRtsKipModal}_create-new`);
if (openButtonСompositionRtsKip) {
    openButtonСompositionRtsKip.addEventListener("click", () => openModal(СompositionRtsKipModal));
}
const closeButtonСompositionRtsKip = document.getElementById(`${СompositionRtsKipModal}_close`);
if (closeButtonСompositionRtsKip) {
    closeButtonСompositionRtsKip.addEventListener("click", () => closeModal(СompositionRtsKipModal));
}
//                                                                                   Пагинация добавление новых строк и учет записей в таблицы


// Универсальная функция для установки пагинации Update2
function setupPagination(tableId, paginationId, rowsPerPage) {
    const pagination = document.getElementById(paginationId);
    pagination.innerHTML = "";
  
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const rows = tableBody.querySelectorAll("tr");
    const totalPages = Math.ceil(rows.length / rowsPerPage);
  
    // Создаем стрелку для перехода на предыдущую страницу
    const prevButton = document.createElement("div");
    prevButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pagination-arrow"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
    prevButton.classList.add("pagination-arrow", "prev");
  
    // Создаем стрелку для перехода на следующую страницу
    const nextButton = document.createElement("div");
    nextButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pagination-arrow"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
    nextButton.classList.add("pagination-arrow", "next");
  
    pagination.appendChild(prevButton);
  
    let currentPage = 1; // Начальная страница
  
    // Создаем кнопки страниц
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement("div");
        pageButton.textContent = i;
        pageButton.classList.add("pagination-btn");
        if (i === currentPage) {
            pageButton.classList.add("active");
        }
  
        pageButton.addEventListener("click", function () {
            currentPage = i;
            displayTable(tableId, currentPage, rowsPerPage);
            updatePagination(tableId, paginationId, currentPage, rowsPerPage);
        });
  
        pagination.appendChild(pageButton);
    };
  
    pagination.appendChild(nextButton);
  
    // Обновляем состояние стрелок и кнопок
    updatePagination(tableId, paginationId, currentPage, rowsPerPage);
  
    // Обработка стрелки "назад"
    prevButton.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            displayTable(tableId, currentPage, rowsPerPage);
            updatePagination(tableId, paginationId, currentPage, rowsPerPage);
        };
    });
  
    // Обработка стрелки "вперед"
    nextButton.addEventListener("click", () => {
        if (currentPage < totalPages) {
            currentPage++;
            displayTable(tableId, currentPage, rowsPerPage);
            updatePagination(tableId, paginationId, currentPage, rowsPerPage);
        };
    });
};

  // Универсальная функция для обновления пагинации Update 2
function updatePagination(tableId, paginationId, currentPage, rowsPerPage) {
    const pageButtons = document.querySelectorAll(`#${paginationId} .pagination-btn`);
    const prevButton = document.querySelector(`#${paginationId} .pagination-arrow.prev`);
    const nextButton = document.querySelector(`#${paginationId} .pagination-arrow.next`);
  
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const rows = tableBody.querySelectorAll("tr");
    const totalPages = Math.ceil(rows.length / rowsPerPage);
  
    // Обновляем состояние кнопок страниц
    pageButtons.forEach(button => {
        button.classList.remove("active");
        if (parseInt(button.textContent) === currentPage) {
            button.classList.add("active");
        }
    });
  
    // Обновляем состояние стрелки "назад"
    if (currentPage === 1) {
        prevButton.classList.add("disabled");
    }else{
        prevButton.classList.remove("disabled");
    };
  
    // Обновляем состояние стрелки "вперед"
    if (currentPage === totalPages) {
        nextButton.classList.add("disabled");
    }else{
        nextButton.classList.remove("disabled");
    };
};

  // Универсальная функция для отображения строк таблицы Update 2
function displayTable(tableId, page, rowsPerPage) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const rows = tableBody.querySelectorAll("tr");
  
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
  
    // Скрываем все строки и показываем только те, что относятся к текущей странице
    rows.forEach((row, index) => {
        row.style.display = (index >= startIndex && index < endIndex) ? "" : "none";
    });
};

  // Добавление MutationObserver для отслеживания изменений в таблице Update 2
function observeTableChanges(tableId, paginationId, rowsPerPage, modalId) {
    //Update3
    const modal = document.getElementById(modalId);
    if (modal){
        var applyButton = modal.querySelector('.apply-menu-button');
    }
    function activateApplyButton(){
        applyButton.classList.add("active");
    }
    const tableObserver = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                setupPagination(tableId, paginationId, rowsPerPage);
                displayTable(tableId, 1, rowsPerPage); // Переключаемся на первую страницу после обновления
                activateApplyButton();
            }
        });
    });
    const tableBody = document.querySelector(`#${tableId} tbody`);
    tableObserver.observe(tableBody, {
        childList: true, // отслеживаем добавление и удаление дочерних элементов
    });
    //Update3
    tableBody.addEventListener("input", function(event) {   
        if (event.target.classList.contains("input-cell")){
            activateApplyButton();
        }
    });
};

function updateTotalRecords(tableId,totalRecordsId) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const rows = tableBody.querySelectorAll("tr");
    const totalRecordsElement = document.getElementById(totalRecordsId);

    // Общее количество строк, включая скрытые
    totalRecordsElement.textContent = `${rows.length} записей`;
};


// Пример инициализации для главной таблицы Update 2
//setupPagination("list-of-starts_table", "list-of-starts_pagination", 15); // 15 строк на страницу для таблицы list-of-starts_table
//displayTable("list-of-starts_table", 1, 15);
//observeTableChanges("list-of-starts_table", "list-of-starts_pagination", 15);
//updateTotalRecords("list-of-starts_table","total-records-of-list-of-starts");

// Универсальная функция для сокрытия лишних строк таблицы
function hideExtraRows(tableId,page,rowsPerPage) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    const rows = tableBody.querySelectorAll("tr");
    
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    
    // Оставляем видимыми только 10 строк на текущей странице
    rows.forEach((row, index) => {
        if (index >= startIndex && index < endIndex) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        };
    });
};

// Универсальная функция для добавления новой строки в таблицу
function addNewRow(tableId,page,rowsPerPage,totalRecordsId,paginationId,newRowData) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    
    // Создаем новую строку
    const newRow = document.createElement("tr");
    newRow.innerHTML = newRowData;
    
    // Вставляем новую строку в начало таблицы
    const firstVisibleRowIndex = (page - 1) * rowsPerPage;
    const firstRow = tableBody.querySelectorAll("tr")[firstVisibleRowIndex];
    tableBody.insertBefore(newRow, firstRow);
    
    // Скрываем лишние строки, если их стало больше 10 на странице
    hideExtraRows(tableId,page,rowsPerPage);
    
    // Обновляем общее количество записей и пагинацию
    updateTotalRecords(tableId, totalRecordsId);
    setupPagination(tableId, paginationId, rowsPerPage);
    displayTable(tableId, page, rowsPerPage);
    updatePagination(tableId, paginationId,rowsPerPage);
};


// EventListener для кнопки открытия/сокрытия блока "ДЕТАЛИ" на меню создания и редактирования
document.querySelectorAll('.toggle-button').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.closest('.edit-menu-list_item_details');
        const inputGroup = item.querySelector('.edit-menu_input-group_details');
        const arrow = button.querySelector('.arrow');
        
        // Переключаем классы для показа/скрытия и поворота стрелки
        inputGroup.classList.toggle('hidden');
        arrow.classList.toggle('rotate');
    });
});
                                //Всё про появление меню пр нажатии чекбокса в модальных окошках НАЧАЛО
let currentTableId = null; // Хранит id таблицы, с которой работаем
let selectedRows = []; // Выбранные строки
let currentMenuCheckbox = null;

function showCheckboxMenu(checkbox){
    currentMenuCheckbox = checkbox;
    const table = checkbox.closest('table');
    currentTableId = table.id; 

    const menu = document.getElementById('checkbox-menu');
    const rect = checkbox.getBoundingClientRect();

                // Позиционирование меню
    menu.style.left = `${rect.left + window.scrollX + 20}px`;
    menu.style.top = `${rect.top + window.scrollY }px`;
    menu.style.display = 'flex';

    updateSelectedCount(); // Обновляем счетчик
}

function hideCheckboxMenu(){
    const menu = document.getElementById('checkbox-menu');
    menu.style.display = 'none';
    currentMenuCheckbox = null;
    currentTableId = null;
}
                         
// Обновление количества выбранных чекбоксов
function updateSelectedCount() {
    if (!currentTableId) return;
                                
    const table = document.getElementById(currentTableId);
    const selectedCheckboxes = table.querySelectorAll('.vds-RTS-checkbox:checked').length;
    document.getElementById('selected-count').innerText = `Выбрано: ${selectedCheckboxes} элементов`;
}

document.addEventListener('click', (event) =>{
    const checkbox = event.target.closest('.vds-RTS-checkbox');

    if(checkbox){
        if(checkbox.checked){
            showCheckboxMenu(checkbox);
        }else{
            hideCheckboxMenu();
        };
    };
});
document.querySelectorAll('table').forEach(table=> {
    table.addEventListener('mouseenter', (event) => {
        const checkboxContainer = event.target.closest('td');
        const checkbox = checkboxContainer?.querySelector('.vds-RTS-checkbox');

        if (checkbox && checkbox.checked){
            showCheckboxMenu(checkbox);
        }
    }, true);

    table.addEventListener('mouseleave', (event) =>{
        const related = event.relatedTarget;
        const menu = document.getElementById('checkbox-menu');

        if (!menu.contains(related)) hideCheckboxMenu();
    });
});

document.getElementById('checkbox-menu').addEventListener('mouseleave', hideCheckboxMenu)
                                                //Всё про появление меню пр нажатии чекбокса в модальных окошках КОНЕЦ




            //Работа с выпадающим меню
// Закрытие меню и сброс чекбоксов
function clearCheckboxMenu() {
    if (!currentTableId) return;
                                
    const table = document.getElementById(currentTableId);
    table.querySelectorAll('.vds-RTS-checkbox').forEach(checkbox => checkbox.checked = false);
                                
   hideCheckboxMenu();

}

// Копирование выбранных строк + addnewrow сделать
function copySelectedRows() {
    if (!currentTableId) return;
                                
    const table = document.getElementById(currentTableId);
    const rows = [...table.querySelectorAll('.vds-RTS-checkbox:checked')].map(checkbox => checkbox.closest('tr'));
                                
    rows.forEach(row => {
        const rowHtml = [...row.querySelectorAll('td')].map(cell => `<td>${cell.innerHTML}</td>`).join('');
        insertRow(`<tr>${rowHtml}</tr>`); // Передаем строку для обработки
    });
                                
    alert('Выбранные строки скопированы.');
}
                                
// Удаление выбранных строк
function deleteSelectedRows() {
    if (!currentTableId) return;
                                
    const table = document.getElementById(currentTableId);
    const rows = [...table.querySelectorAll('.vds-RTS-checkbox:checked')].map(checkbox => checkbox.closest('tr'));
    rows.forEach( row => {
        row.classList.add('rowreadytodelete');

        row.querySelectorAll('input').forEach(input => {
            input.disabled = true;
        });
    });
    const modal = table.closest('div[id]');
    console.log(modal);
                                
    clearCheckboxMenu(); // Закрываем меню после удаления
}


//Вопросы фильтрации в главной таблице
document.addEventListener("DOMContentLoaded", function () {
    // Открытие и закрытие выпадающего списка
    document.querySelectorAll(".open-overlay").forEach(button => {
        button.addEventListener("click", function () {
            const filtrationElement = this.closest(".filtration-element"); // Ищем родителя filtration-element
            if (!filtrationElement) return;

            const parentId = filtrationElement.id; // Берем его ID
            const overlay = document.querySelector(`.box-overlay[data-overlay="${parentId}"]`); // Ищем нужный box-overlay
            const icon = this.querySelector(".open-overlay__icon");

            if (overlay) {
                const isHidden = overlay.style.display === "none" || !overlay.style.display;
                overlay.style.display = isHidden ? "block" : "none";
                icon.classList.toggle("rotated", isHidden);
            }
        });
    });

    // Выбор элементов в меню
    document.querySelectorAll(".select-overlay__item").forEach(item => {
        item.addEventListener("click", function () {
            const status = this.querySelector(".select-overlay__status");

            if (status) {
                // Переключаем видимость галочки
                status.style.display = status.style.display === "block" ? "none" : "block";
            }

            // Ищем filtration-element, к которому относится этот item
            const overlay = this.closest(".box-overlay");
            if (!overlay) return;

            const parentId = overlay.getAttribute("data-overlay"); // Берём data-overlay
            const filtrationElement = document.getElementById(parentId); // Находим filtration-element по ID

            if (filtrationElement) {
                updateSelectedCount(filtrationElement); // Обновляем счётчик
            }
        });
    });

    function updateSelectedCount(filtrationElement) {
        const countValue = filtrationElement.querySelector(".count-selected__value"); // Ищем счётчик внутри filtration-element
        const countWrapper = filtrationElement.querySelector(".count-selected"); // Контейнер счетчика
        const selectedItems = filtrationElement
            .closest(".data-box_item") // Переход к общему контейнеру
            .querySelectorAll(".select-overlay__status[style*='block']"); // Считаем только включённые галочки
        const resetButton = filtrationElement.querySelector(".input-select__reset");
        if (selectedItems.length > 0) {
            countValue.textContent = selectedItems.length;
            countWrapper.classList.remove("d-none");
            resetButton.classList.remove("d-none");
        } else {
            countWrapper.classList.add("d-none");
            resetButton.classList.add("d-none");
        }
    }
});

document.querySelectorAll(".input-select__reset").forEach(resetButton => {
    resetButton.addEventListener("click", function () {
        const parent = this.closest(".filtration-element");
        const overlay = parent.nextElementSibling; // Получаем соответствующее меню
        const checkmarks = overlay.querySelectorAll(".select-overlay__status");
        const countValue = parent.querySelector(".count-selected__value");
        const countBox = parent.querySelector(".count-selected");
        const overlayIcon = parent.querySelector(".open-overlay__icon");

        // Сбрасываем все галочки
        checkmarks.forEach(checkmark => {
            checkmark.style.display = "none";
        });

        // Скрываем счетчик, кнопку сброса и сам оверлей
        countValue.textContent = "";
        countBox.classList.add("d-none");
        this.classList.add("d-none");
        overlay.style.display = "none";

        // Возвращаем иконку в исходное положение
        overlayIcon.style.transform = "rotate(0deg)";
    });
});

/* Переделать*/ 
document.querySelectorAll("[data-sort-trigger]").forEach(button => {
    button.addEventListener("click", function () {
        const sortingElement = this.closest("[data-sort-container]"); // Ищем контейнер сортировки
        if (!sortingElement) return;

        const parentId = sortingElement.getAttribute("id"); // Берем его ID
        const overlay = document.querySelector(`[data-sort-overlay="${parentId}"]`); // Ищем нужный overlay
        const icon = this.querySelector("[data-sort-icon]");

        if (overlay) {
            const isHidden = overlay.style.display === "none" || !overlay.style.display;
            overlay.style.display = isHidden ? "block" : "none";
            icon.classList.toggle("rotated", isHidden);
        }
    });
});

// Обработчик выбора сортировки
document.querySelectorAll("[data-sort-overlay] .select-overlay__item").forEach(item => {
    item.addEventListener("click", function () {
        const sortingElement = this.closest("[data-sort-container]"); // Определяем родителя
        if (!sortingElement) return;

        const selectedText = sortingElement.querySelector("[data-sort-selected]");
        const sortType = this.getAttribute("data-sort");
        selectedText.textContent = this.querySelector(".select-overlay__value").textContent;

        const overlay = sortingElement.querySelector("[data-sort-overlay]");
        overlay.style.display = "none";

        sortTable(sortType);
    });
});

// Функция сортировки
function sortTable(sortType) {
    const tableBody = document.querySelector("#list-of-starts_table tbody");
    let rows = Array.from(tableBody.querySelectorAll("tr"));

    if (sortType !== "default") {
        rows.sort((a, b) => {
            let dateA = parseDate(a.getAttribute("data-main-start"));
            let dateB = parseDate(b.getAttribute("data-main-start"));

            return sortType === "asc" ? dateA - dateB : dateB - dateA;
        });
    }

    // Обновляем порядок строк
    tableBody.innerHTML = "";
    rows.forEach(row => tableBody.appendChild(row));
    applyFilters();
}

// Функция парсинга даты
function parseDate(dateString) {
    let parts = dateString.split(" ");
    let time = parts[0].split(":");
    let date = parts[1].split("-");

    return new Date(
        parseInt(date[0]),  
        parseInt(date[1]) - 1, 
        parseInt(date[2]),  
        parseInt(time[0]),  
        parseInt(time[1]),  
        parseInt(time[2])   
    );
}
/* Переделать*/

const filterItems = document.querySelectorAll(".select-overlay__item");
const resetButtons = document.querySelectorAll(".input-select__reset");
const table = document.getElementById("list-of-starts_table");
const tbody = table.querySelector("tbody");
const paginationContainer = document.getElementById("list-of-starts_pagination");

let activeFilters = {}; 
let currentPage = 1;
const rowsPerPage = 10; 

filterItems.forEach(item => {
    item.addEventListener("click", function () {
        const filterCategory = item.closest(".select-overlay")?.dataset.filterCategory; 
        const filterValue = item.querySelector(".select-overlay__value").textContent.trim();

        if (!filterCategory) return;

        if (!activeFilters[filterCategory]) {
            activeFilters[filterCategory] = [];
        }

        const index = activeFilters[filterCategory].indexOf(filterValue);
        if (index !== -1) {
            activeFilters[filterCategory].splice(index, 1);
            if (activeFilters[filterCategory].length === 0) {
                delete activeFilters[filterCategory];
            }
        } else {
            activeFilters[filterCategory].push(filterValue);
        }

        currentPage = 1; 
        applyFilters();
    });
});

resetButtons.forEach(button => {
    button.addEventListener("click", function () {
        const filterCategory = button.dataset.filterCategory; 
        if (filterCategory) {
            delete activeFilters[filterCategory]; 
        }
        currentPage = 1; 
        applyFilters();
    });
});

function applyFilters() {
    const rows = Array.from(tbody.querySelectorAll("tr"));

    const filteredRows = rows.filter(row => {
        return Object.entries(activeFilters).every(([category, values]) => {
            const cell = row.querySelector(`td[data-filter-category="${category}"]`);
            return cell && values.includes(cell.textContent.trim());
        });
    });

    updatePaginationMain(filteredRows);
}

function updatePaginationMain(filteredRows) {
    const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
    if (currentPage > totalPages) currentPage = Math.max(1, totalPages); 

    paginationContainer.innerHTML = "";

    if (totalPages > 1) {
        // Кнопка «Назад» (←)
        const prevButton = createPaginationButton("", () => {
            if (currentPage > 1) {
                currentPage--;
                updatePaginationMain(filteredRows);
            }
        }, currentPage === 1);
        prevButton.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pagination-arrow"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
        paginationContainer.appendChild(prevButton);
        // Номера страниц
        for (let i = 1; i <= totalPages; i++) {
            const pageButton = createPaginationButton(i, () => {
                currentPage = i;
                updatePaginationMain(filteredRows);
            }, i === currentPage);
            paginationContainer.appendChild(pageButton);
        }

        // Кнопка «Вперед» (→)
        const nextButton = createPaginationButton("", () => {
            if (currentPage < totalPages) {
                currentPage++;
                updatePaginationMain(filteredRows);
            }
        }, currentPage === totalPages);
        nextButton.innerHTML= `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pagination-arrow"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
        paginationContainer.appendChild(nextButton);
    }

    showPage(filteredRows);
}

function showPage(filteredRows) {
    tbody.querySelectorAll("tr").forEach(row => (row.style.display = "none"));

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    filteredRows.slice(start, end).forEach(row => (row.style.display = ""));
}

function createPaginationButton(text, onClick, isDisabled = false) {
    const button = document.createElement("button");
    button.textContent = text;
    button.className = "pagination-button";
    button.disabled = isDisabled;
    
    if (isDisabled) {
        button.classList.add("disabled");
    } else {
        button.classList.remove("disabled");
    }

    button.addEventListener("click", onClick);
    return button;
}

applyFilters();

//Вопросы фильтрации в главной таблице

//Меню взаимодействия
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('list-of-starts_menu');

    function showCheckboxMenu(checkbox) {
        const label = checkbox.closest('label');
        if (!label) return;

        const rect = label.getBoundingClientRect();
        menu.style.left = `${rect.right + window.scrollX + 0}px`;
        menu.style.top = `${rect.top + window.scrollY - 9.5}px`;
        menu.style.display = 'flex';
    }

    function hideCheckboxMenu() {
        menu.style.display = 'none';
    }

    document.querySelectorAll('.list-of-starts_checkbox').forEach(checkbox => {
        const label = checkbox.closest('label');
        if (!label) return;

        // Показ меню при наведении, если чекбокс нажат
        label.addEventListener('mouseenter', () => {
            if (checkbox.checked) {
                showCheckboxMenu(checkbox);
            }
        });

        // Закрытие меню при уходе курсора
        label.addEventListener('mouseleave', (event) => {
            if (!menu.contains(event.relatedTarget)) {
                hideCheckboxMenu();
            }
        });

        // При клике снимаем все другие чекбоксы и показываем меню
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                document.querySelectorAll('.list-of-starts_checkbox').forEach(otherCheckbox => {
                    if (otherCheckbox !== checkbox) {
                        otherCheckbox.checked = false;
                    }
                });
                showCheckboxMenu(checkbox);
            } else {
                hideCheckboxMenu();
            }
        });
    });

    menu.addEventListener('mouseleave', hideCheckboxMenu);
});

updateTotalRecords("list-of-starts_table","total-records-of-list-of-starts");

function clearSelectionMainTable() {
    const checkedCheckbox = document.querySelector('.list-of-starts_checkbox:checked');
    const menu = document.getElementById('list-of-starts_menu');
    if (checkedCheckbox) {
        checkedCheckbox.checked = false;
        menu.style.display = 'none';
    }
}

function deleteSelectedRowMainTable() {
    const menu = document.getElementById('list-of-starts_menu');
    const selectedRow = tbody.querySelector(".list-of-starts_checkbox:checked")?.closest("tr");
    if (selectedRow) {
        menu.style.display = 'none';
        selectedRow.remove();
        applyFilters();
        updateTotalRecords("list-of-starts_table","total-records-of-list-of-starts");
    }
}

function copySelectedRowMainTable() {
    const selectedRow = tbody.querySelector(".list-of-starts_checkbox:checked")?.closest("tr");
    const menu = document.getElementById('list-of-starts_menu');
    const checkedCheckbox = document.querySelector('.list-of-starts_checkbox:checked');
    if (selectedRow) {
        checkedCheckbox.checked = false;
        const clonedRow = selectedRow.cloneNode(true);
        menu.style.display = 'none';
        tbody.appendChild(clonedRow);
        applyFilters();
        updateTotalRecords("list-of-starts_table","total-records-of-list-of-starts");
    }
}

/*Функция открытия меню редактирования*/ 
function openEditMenu() {
    const selectedRow = document.querySelector(".list-of-starts_checkbox:checked")?.closest("tr");
    const editMenu = document.getElementById("creation-menu");

    if (!selectedRow) return;

    // Меняем заголовок
    editMenu.querySelector(".headline").textContent = "Редактирование запуска";

    // Заполняем ID строки
    document.getElementById("edit-menu_tr-id").textContent = `#${selectedRow.dataset.id}`;

    // Разбираем данные из атрибутов
    const mainStartData = selectedRow.dataset.mainStart?.split("&") || [];
    const backupStartData = selectedRow.dataset.backupStart?.split("&") || [];
    const spaceportData = selectedRow.dataset.spaceport?.split("&") || [];
    const launchVehicleData = selectedRow.dataset.launchVehicle?.split("&") || [];
    const boosterData = selectedRow.dataset.booster?.split("&") || [];
    const spacecraftData = selectedRow.dataset.spacecraft?.split("&") || [];
    const detailsData = selectedRow.dataset.details?.split("&") || [];

    // Заполняем поля (если данных нет, ставим пустые строки)
    document.getElementById("creation-menu_main-start_time-start").value = mainStartData[0] || "";
    document.getElementById("creation-menu_main-start_date-start").value = mainStartData[1] || "";
    document.getElementById("creation-menu_main-start_dt").value = mainStartData[2] || "";

    document.getElementById("creation-menu_backup-start_time-start").value = backupStartData[0] || "";
    document.getElementById("creation-menu_backup-start_date-start").value = backupStartData[1] || "";
    document.getElementById("creation-menu_backup-start_dt").value = backupStartData[2] || "";

    document.getElementById("creation-menu_spaceport_name").value = spaceportData[0] || "";
    document.getElementById("creation-menu_spaceport_number").value = spaceportData[1] || "";

    document.getElementById("creation-menu_launch-vehicle_type").value = launchVehicleData[0] || "";
    document.getElementById("creation-menu_launch-vehicle_serial-number").value = launchVehicleData[1] || "";
    document.getElementById("creation-menu_launch-vehicle_flight-number").value = launchVehicleData[2] || "";

    document.getElementById("creation-menu_booster_type").value = boosterData[0] || "";
    document.getElementById("creation-menu_booster_serial-number").value = boosterData[1] || "";
    document.getElementById("creation-menu_booster_flght-number").value = boosterData[2] || "";
    document.getElementById("creation-menu_booster_reference-number").value = boosterData[3] || "";

    document.getElementById("creation-menu_spacecraft_type").value = spacecraftData[0] || "";
    document.getElementById("creation-menu_spacecraft_fight-number").value = spacecraftData[1] || "";

    document.getElementById("creation-menu_details_customer").value = detailsData[0] || "";
    document.getElementById("creation-menu_details_objective").value = detailsData[1] || "";

    // Чекбокс "Запуск без РБ" включается, если boosterData пустой
    if(selectedRow.dataset.booster.trim().length === 0){
        document.getElementById("creation-menu_booster-checkbox").checked = true;
        const inputs = document.querySelectorAll("#creation-menu_booster_type, #creation-menu_booster_serial-number, #creation-menu_booster_flght-number, #creation-menu_booster_reference-number");
        inputs.forEach(input => {
            input.disabled = true; // Блокируем/разблокируем поле
            input.closest("label").style.color =  "gray"; // Делаем текст серым
        });
    }else{
        document.getElementById("creation-menu_booster-checkbox").checked = false;
    }
    console.log('aaa',selectedRow.dataset.booster.trim())


    // Переключатель статуса (если `dataset.status` равно "true", то чекбокс включен)
    const statusCheckbox = document.getElementById("creation-menu_switch");
    console.log(document.getElementById("creation-menu_switch"))
    document.getElementById("creation-menu_switch").checked = selectedRow.dataset.status === "true";
    if (statusCheckbox.checked === true){
        document.getElementById("creation-menu_switch").checked = true;
    }else{
        document.getElementById("creation-menu_switch").checked = false;
    }
    ChangeSwitchLabel();
    
    document.getElementById("creation-menu_create-pusk").style.display = "none";
    document.getElementById("creation-menu_edit-pusk").style.display = "block";
    // Показываем меню
    editMenu.style.display = "block";
}

/*Функция применения изменений*/ 
function applyEditChanges() {
    const menu = document.getElementById("creation-menu");
    const selectedRow = document.querySelector(".list-of-starts_checkbox:checked")?.closest("tr");

    if (!selectedRow) return; // Если строка не найдена, выход

    // Заполняем строку новыми данными
    selectedRow.dataset.mainStart = `${document.getElementById("creation-menu_main-start_time-start").value}&${document.getElementById("creation-menu_main-start_date-start").value}&${document.getElementById("creation-menu_main-start_dt").value}`;
    selectedRow.dataset.backupStart = `${document.getElementById("creation-menu_backup-start_time-start").value}&${document.getElementById("creation-menu_backup-start_date-start").value}&${document.getElementById("creation-menu_backup-start_dt").value}`;
    selectedRow.dataset.spaceport = `${document.getElementById("creation-menu_spaceport_name").value}&${document.getElementById("creation-menu_spaceport_number").value}`;
    selectedRow.dataset.launchVehicle = `${document.getElementById("creation-menu_launch-vehicle_type").value}&${document.getElementById("creation-menu_launch-vehicle_serial-number").value}&${document.getElementById("creation-menu_launch-vehicle_flight-number").value}`;
    if ( document.getElementById("creation-menu_booster-checkbox").checked === true){
        selectedRow.dataset.booster = "";
    }else{
        selectedRow.dataset.booster = `${document.getElementById("creation-menu_booster_type").value}&${document.getElementById("creation-menu_booster_serial-number").value}&${document.getElementById("creation-menu_booster_flght-number").value}&${document.getElementById("creation-menu_booster_reference-number").value}`;
    }
    selectedRow.dataset.spacecraft = `${document.getElementById("creation-menu_spacecraft_type").value}&${document.getElementById("creation-menu_spacecraft_fight-number").value}`;
    selectedRow.dataset.status = document.getElementById("creation-menu_switch").checked;
    selectedRow.dataset.details = `${document.getElementById("creation-menu_details_customer").value}&${document.getElementById("creation-menu_details_objective").value}`;

    // Обновляем видимые значения в строке таблицы
    selectedRow.cells[1].textContent = document.getElementById("creation-menu_main-start_date-start").value;
    selectedRow.cells[2].textContent = document.getElementById("creation-menu_main-start_time-start").value;
    selectedRow.cells[3].textContent = document.getElementById("creation-menu_booster_type").value || "—";
    selectedRow.cells[4].textContent = document.getElementById("creation-menu_booster_serial-number").value || "—";
    selectedRow.cells[5].textContent = document.getElementById("creation-menu_launch-vehicle_type").value || "—";
    selectedRow.cells[6].textContent = document.getElementById("creation-menu_spacecraft_type").value || "—";
    selectedRow.cells[7].textContent = document.getElementById("creation-menu_spaceport_name").value || "—";
    console.log(selectedRow.cells[6].textContent)
    // Обновляем статус
    const statusElement = selectedRow.cells[8].querySelector("span");
    statusElement.textContent = document.getElementById("creation-menu_switch").checked ? "Выполнен" : "Не выполнен";
    statusElement.className = document.getElementById("creation-menu_switch").checked ? "true-start" : "false-start";

    // Закрываем меню-
    menu.style.display = "none";
    applyFilters();
}

function openCreationMenu() {
    const editMenu = document.getElementById("creation-menu");

    // Меняем заголовок
    editMenu.querySelector(".headline").textContent = "Создание запуска";

    // Заполняем ID строки
    document.getElementById("edit-menu_tr-id").textContent = `#${19}`;

    CancelPusk();
    ChangeSwitchLabel();
    
    
    document.getElementById("creation-menu_create-pusk").style.display = "block";
    document.getElementById("creation-menu_edit-pusk").style.display = "none";
    // Показываем меню
    editMenu.style.display = "block";
}

function ChangeSwitchLabel() {
    const statusTextLabel = document.querySelector("#creation-menu_switch").closest(".edit-menu_switch").nextElementSibling;
    if (statusTextLabel) {
        statusTextLabel.textContent = document.getElementById("creation-menu_switch").checked ? "Выполнен" : "Не выполнен";
    }
};

document.getElementById("creation-menu_switch").addEventListener("change", function ChangeSwitchLabel() {
    const statusTextLabel = document.querySelector("#creation-menu_switch").closest(".edit-menu_switch").nextElementSibling;
    if (statusTextLabel) {
        statusTextLabel.textContent = document.getElementById("creation-menu_switch").checked ? "Выполнен" : "Не выполнен";
    }
});

document.getElementById("creation-menu_booster-checkbox").addEventListener("change", function() {
    const inputs = document.querySelectorAll("#creation-menu_booster_type, #creation-menu_booster_serial-number, #creation-menu_booster_flght-number, #creation-menu_booster_reference-number");
    
    inputs.forEach(input => {
        input.disabled = this.checked; // Блокируем/разблокируем поле
        input.closest("label").style.color = this.checked ? "gray" : ""; // Делаем текст серым
    });
});

function createNewRowMainTable() {
    const tbody = document.querySelector("#list-of-starts_table tbody");

    // Получаем данные из формы
    const id = document.getElementById("edit-menu_tr-id").textContent.replace("#", "");
    const mainStartTime = document.getElementById("creation-menu_main-start_time-start").value;
    const mainStartDate = document.getElementById("creation-menu_main-start_date-start").value;
    const mainStartDt = document.getElementById("creation-menu_main-start_dt").value;

    const backupStartTime = document.getElementById("creation-menu_backup-start_time-start").value;
    const backupStartDate = document.getElementById("creation-menu_backup-start_date-start").value;
    const backupStartDt = document.getElementById("creation-menu_backup-start_dt").value;

    const spaceportName = document.getElementById("creation-menu_spaceport_name").value;
    const spaceportNumber = document.getElementById("creation-menu_spaceport_number").value;

    const launchVehicleType = document.getElementById("creation-menu_launch-vehicle_type").value;
    const launchVehicleSerial = document.getElementById("creation-menu_launch-vehicle_serial-number").value;
    const launchVehicleFlight = document.getElementById("creation-menu_launch-vehicle_flight-number").value;

    const boosterType = document.getElementById("creation-menu_booster_type").value;
    const boosterSerial = document.getElementById("creation-menu_booster_serial-number").value;
    const boosterFlight = document.getElementById("creation-menu_booster_flght-number").value;
    const boosterReference = document.getElementById("creation-menu_booster_reference-number").value;

    const spacecraftType = document.getElementById("creation-menu_spacecraft_type").value;
    const spacecraftFlight = document.getElementById("creation-menu_spacecraft_fight-number").value;

    const status = document.getElementById("creation-menu_switch").checked ? "true" : "false";

    const detailsCustomer = document.getElementById("creation-menu_details_customer").value;
    const detailsObjective = document.getElementById("creation-menu_details_objective").value;

    // Создаём строку
    const newRow = document.createElement("tr");
    newRow.dataset.id = id;
    newRow.dataset.mainStart = `${mainStartTime}&${mainStartDate}&${mainStartDt}`;
    newRow.dataset.backupStart = `${backupStartTime}&${backupStartDate}&${backupStartDt}`;
    newRow.dataset.spaceport = `${spaceportName}&${spaceportNumber}`;
    newRow.dataset.launchVehicle = `${launchVehicleType}&${launchVehicleSerial}&${launchVehicleFlight}`;
    newRow.dataset.booster = boosterType || boosterSerial || boosterFlight || boosterReference ? 
                             `${boosterType}&${boosterSerial}&${boosterFlight}&${boosterReference}` : "";
    newRow.dataset.spacecraft = `${spacecraftType}&${spacecraftFlight}`;
    newRow.dataset.status = status;
    newRow.dataset.details = `${detailsCustomer}&${detailsObjective}`;

    // Заполняем строку
    newRow.innerHTML = `
        <td><label><input class="list-of-starts_checkbox" type="checkbox">#${id}</label></td>
        <td>${mainStartDate}</td>
        <td>${mainStartTime}</td>
        <td data-filter-category="filter_upper-stage">${boosterType || "—"}</td>
        <td>${boosterSerial || "—"}</td>
        <td data-filter-category="filter_launch-vehicle">${launchVehicleType}</td>
        <td>${launchVehicleSerial}</td>
        <td data-filter-category="filter_spaceport">${spaceportName}</td>
        <td data-filter-category="filter_status"><span class="${status === "true" ? "true-start" : "false-start"}">${status === "true" ? "Выполнен" : "Не выполнен"}</span></td>
    `;

    // Добавляем строку в таблицу
    tbody.appendChild(newRow);

    // Обновляем счётчик строк
    updateTotalRecords("list-of-starts_table", "total-records-of-list-of-starts");
    applyFilters();

    // Закрываем меню
    document.getElementById("creation-menu").style.display = "none";
}