$(document).ready(function(){
	$('[data-toggle="tooltip"]').tooltip();
	
	function renderTable() {
		const tableBody = $('#employee-table-body');
		tableBody.empty(); 

		employeesData.forEach(employee => {
			const row = `
				<tr>
					<td>
						<span class="custom-checkbox">
							<input type="checkbox" id="checkbox${employee.id}" name="options[]" value="${employee.id}">
							<label for="checkbox${employee.id}"></label>
						</span>
					</td>
					<td>${employee.name}</td>
					<td>${employee.email}</td>
					<td>${employee.address}</td>
					<td>${employee.phone}</td>
					<td>
						<a href="#editEmployeeModal" class="edit" data-toggle="modal"><i class="material-icons" data-toggle="tooltip" title="Edit"></i></a>
						<a href="#deleteEmployeeModal" class="delete" data-toggle="modal"><i class="material-icons" data-toggle="tooltip" title="Delete"></i></a>
					</td>
				</tr>
			`;
			tableBody.append(row);
		});
	}
	renderTable();
	$("#add-employee-form").validate({
		rules: {
			"name": {
				required: true
			},
			"email": {
				required: true,
				email: true 
			},
			"address": {
				required: true
			},
			"phone": {
				required: true,
			}
		},
		messages: {
			"name": {
				required: "Vui lòng nhập tên"
			},
			"email": {
				required: "Vui lòng nhập email",
				email: "Vui lòng nhập đúng định dạng email"
			},
			"address": {
				required: "Vui lòng nhập địa chỉ"
			},
			"phone": {
				required: "Vui lòng nhập số điện thoại"
			}
		},
		submitHandler: function(form) {
			const newEmployee = {
				id: new Date().getTime(),
				name: $('#add-name').val().trim(),
				email: $('#add-email').val().trim(),
				address: $('#add-address').val().trim(),
				phone: $('#add-phone').val().trim()
			};

			employeesData.push(newEmployee); 
			renderTable(); 

			$('#addEmployeeModal').modal('hide');
		}
	});
	$('#addEmployeeModal').on('hidden.bs.modal', function () {
		$('#add-employee-form').trigger('reset');
		$("#add-employee-form").validate().resetForm();
	});
	var checkbox = $('table tbody input[type="checkbox"]');
	$("#selectAll").click(function(){
		if(this.checked){
			checkbox.each(function(){
				this.checked = true;                        
			});
		} else{
			checkbox.each(function(){
				this.checked = false;                        
			});
		} 
	});
	checkbox.click(function(){
		if(!this.checked){
			$("#selectAll").prop("checked", false);
		}
	});
});