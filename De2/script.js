$(document).ready(function() {
    function renderTable() {
        const tableBody = $('#transaction-table-body');
        tableBody.empty();

        transactionsData.forEach(transaction => {
            const row = `
                <tr>
                    <td>
                        <button class="btn btn-sm btn-light btn-row-delete" title="Xóa" data-id="${transaction.id}">×</button>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <a href="#" class="btn-view" title="Xem"><i class="fa fa-eye"></i></a>
                            <a href="#" class="btn-edit" title="Sửa"><i class="fa fa-pencil-alt"></i></a>
                            <a href="#" class="btn-delete" title="Xóa" data-id="${transaction.id}"><i class="fa fa-times"></i></a>
                        </div>
                    </td>
                    <td>${transaction.id}</td>
                    <td>${transaction.customer}</td>
                    <td>${transaction.employee}</td>
                    <td>${new Intl.NumberFormat('vi-VN').format(transaction.amount)}</td>
                    <td>${transaction.date}</td>
                </tr>
            `;
            tableBody.append(row);
        });
    }
    $('#add-transaction-form').validate({
        rules: {
            "customer": {
                required: true
            },
            "employee": {
                required: true
            },
            "amount": {
                required: true,
                number: true, 
                min: 1000      
            }
        },
        messages: {
            "customer": {
                required: "Vui lòng nhập tên khách hàng"
            },
            "employee": {
                required: "Vui lòng nhập tên nhân viên"
            },
            "amount": {
                required: "Vui lòng nhập số tiền",
                number: "Vui lòng chỉ nhập số",
                min: "Số tiền phải lớn hơn hoặc bằng 1,000"
            }
        },
        submitHandler: function(form) {
            const newTransaction = {
                id: Math.floor(1000 + Math.random() * 9000),
                customer: $('#customer-name').val().trim(),
                employee: $('#employee-name').val().trim(),
                amount: parseInt($('#amount').val().trim()),
                date: new Date().toLocaleString('vi-VN', {
                    day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                }).replace('lúc', '')
            };

            transactionsData.unshift(newTransaction);
            renderTable();

            $('#addTransactionModal').modal('hide');
        }
    });
    $('#addTransactionModal').on('hidden.bs.modal', function() {
        $('#add-transaction-form').trigger('reset');
        $('#add-transaction-form').validate().resetForm();
    });
    $('#transaction-table-body').on('click', '.btn-delete, .btn-row-delete', function(e) {
        e.preventDefault();
        if (confirm('Bạn có chắc chắn muốn xóa giao dịch này?')) {
            const transactionId = $(this).data('id');
            transactionsData = transactionsData.filter(t => t.id !== transactionId);
            renderTable();
        }
    });
    renderTable();
});