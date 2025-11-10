// 后端接口基础地址（与后端服务地址一致）
const baseUrl = 'http://localhost:3000/api/contacts';

// 页面加载完成后，自动查询所有联系人并显示
window.onload = getContacts;

// 1. 查询所有联系人并显示到表格
async function getContacts() {
  try {
    // 调用后端端GET接口获取联系人列表
    const res = await fetch(baseUrl);
    const contacts = await res.json(); // 解析JSON响应
    
    // 获取表格 tbody 元素，用于填充数据
    const listElement = document.getElementById('contactList');
    
    // 遍历联系人列表，生成表格行HTML
    listElement.innerHTML = contacts.map(contact => `
      <tr>
        <td>${contact.id}</td>
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>
          <!-- 点击“修改”按钮，调用editContact函数，传入当前联系人信息 -->
          <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}')">修改</button>
          <!-- 点击“删除”按钮，调用deletedeleteContact函数，传入当前联系人ID -->
          <button onclick="deleteContact(${contact.id})">删除</button>
        </td>
      </tr>
    `).join(''); // 拼接所有行，转为字符串
  } catch (err) {
    console.error('查询联系人失败：', err);
  }
}

// 2. 保存联系人（添加或修改共用）
async function saveContact() {
  // 获取表单中的数据
  const editId = document.getElementById('editId').value; // 隐藏的ID（修改时不为空）
  const name = document.getElementById('name').value;     // 姓名输入框的值
  const phone = document.getElementById('phone').value;   // 电话输入框的值

  try {
    if (editId) {
      // 如果有editId，说明是“修改”操作，调用后端PUT接口
      await fetch(`${baseUrl}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }, // 告诉后端请求体是JSON格式
        body: JSON.stringify({ name, phone })            // 发送修改后的数据
      });
    } else {
      // 如果没有editId，说明是“添加”操作，调用后端POST接口
      await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone })            // 发送新联系人数据
      });
    }

    // 操作完成后：重置表单 + 重新查询列表（刷新页面数据）
    document.getElementById('editId').value = ''; // 清空隐藏ID
    document.getElementById('name').value = '';   // 清空姓名输入框
    document.getElementById('phone').value = '';  // 清空电话输入框
    getContacts(); // 重新加载联系人列表
  } catch (err) {
    console.error('保存联系人失败：', err);
  }
}

// 3. 编辑联系人（将数据回显到表单）
function editContact(id, name, phone) {
  // 把要修改的联系人信息填充到表单中
  document.getElementById('editId').value = id;   // 存储ID到隐藏输入框
  document.getElementById('name').value = name;   // 姓名姓名姓名到输入框
  document.getElementById('phone').value = phone; // 填充电话到输入框
}

// 4. 删除联系人
async function deleteContact(id) {
  // 弹出确认框，防止误操作
  if (confirm('确定要删除这个个联系人吗？')) {
    try {
      // 调用后端DELETELETE接口删除指定ID的联系人
      await fetch(`${baseUrl}/${id}`, { method: 'DELETE' });
      getContacts(); // 删除后重新加载列表
    } catch (err) {
      console.error('删除联系人失败：', err);
    }
  }
}