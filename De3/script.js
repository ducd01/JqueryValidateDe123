$(document).ready(function() {
    function renderTable() {
        const tableBody = $('#employee-table-body');
        tableBody.empty();

        employeesData.forEach(employee => {
            const statusIndicator = employee.active 
                ? '<span class="status-indicator status-active"><i class="fa fa-check"></i></span>' 
                : '<span class="status-indicator status-inactive"><i class="fa fa-times"></i></span>';

            const row = `
                <tr>
                    <td class="text-center"><input type="checkbox" class="record-checkbox" data-id="${employee.id}"></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-action btn-view" title="Xem"><i class="fa fa-eye"></i></button>
                            <button class="btn-action btn-edit" title="Sửa"><i class="fa fa-pencil-alt"></i></button>
                            <button class="btn-action btn-delete" title="Xóa" data-id="${employee.id}"><i class="fa fa-times-circle"></i></button>
                        </div>
                    </td>
                    <td>${employee.id}</td>
                    <td>${employee.firstName}</td>
                    <td>${employee.lastName}</td>
                    <td>${employee.address}</td>
                    <td>${statusIndicator}</td>
                </tr>
            `;
            tableBody.append(row);
        });

        $('#results-info').text(`Kết quả 1 đến ${employeesData.length}`);
    }
    $("#add-employee-form").validate({
        rules: {
            "firstName": {
                required: true,
                minlength: 2
            },
            "lastName": {
                required: true,
            },
            "address": {
                required: true
            }
        },
        messages: {
            "firstName": {
                required: "Bắt buộc nhập Tên",
                minlength: "Tên phải có ít nhất 2 ký tự"
            },
            "lastName": {
                required: "Bắt buộc nhập Họ đệm"
            },
            "address": {
                required: "Bắt buộc nhập Địa chỉ"
            }
        },
        submitHandler: function(form) {
            const firstName = $('#first-name').val().trim();
            const lastName = $('#last-name').val().trim();
            const address = $('#address').val().trim();
            const newEmployee = {
                id: Math.max(...employeesData.map(e => e.id)) + 1,
                firstName: firstName,
                lastName: lastName,
                address: address,
                active: true
            };
            employeesData.push(newEmployee);
            renderTable();
            $('#addEmployeeModal').modal('hide');
        }
    });
    $('#addEmployeeModal').on('hidden.bs.modal', function() {
        $('#add-employee-form').trigger('reset'); 
        $("#add-employee-form").validate().resetForm();
    });
    $('#employee-table-body').on('click', '.btn-delete', function(e) {
        e.preventDefault();
        if (confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
            const employeeId = $(this).data('id');
            employeesData = employeesData.filter(e => e.id !== employeeId);
            renderTable();
        }
    });
    $('#select-all').on('click', function() {
        $('.record-checkbox').prop('checked', this.checked);
    });
    renderTable();
});