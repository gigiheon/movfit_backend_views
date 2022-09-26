<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="异常类型" prop="type">
          <el-select v-model="queryParams.type" placeholder="请选择异常类型">
            <el-option label="提示" value="0" />
            <el-option label="手动恢复" value="1" />
          </el-select>
        </el-form-item>
      <el-form-item label="异常名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入异常名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="错误编号" prop="errorId">
        <el-input
          v-model="queryParams.errorId"
          placeholder="请输入错误编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['gymhall:deviceError:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['gymhall:deviceError:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['gymhall:deviceError:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
          v-hasPermi="['gymhall:deviceError:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="deviceErrorList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="异常表" align="center" prop="id" /> -->
      <!-- <el-table-column label="异常类型" align="center" prop="type" >
        <template slot-scope="scope">
        <span v-if="scope.row.type == 0">自动恢复</span>
        <span v-if="scope.row.type == 1">手动重启</span>
        </template>
      </el-table-column> -->
      <el-table-column label="异常名称" align="center" prop="name" />
      <!-- <el-table-column label="异常名称en" align="center" prop="nameEn" /> -->
      <el-table-column label="异常描述" align="center" prop="content" />
      <!-- <el-table-column label="异常描述en" align="center" prop="contentEn" /> -->
      <el-table-column label="恢复手段" align="center" prop="recover" />
      <!-- <el-table-column label="恢复手段en" align="center" prop="recoverEn" /> -->
      <el-table-column label="错误编号" align="center" prop="errorId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:deviceError:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:deviceError:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改设备异常列表对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="异常类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择异常类型">
            <el-option label="提示" value="0" />
            <el-option label="手动恢复" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label="异常名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入异常名称" />
        </el-form-item>
        <el-form-item label="异常名称en" prop="nameEn">
          <el-input v-model="form.nameEn" placeholder="请输入异常名称en" />
        </el-form-item>
        <el-form-item label="异常名称jp" prop="nameJp">
          <el-input v-model="form.nameJp" placeholder="请输入异常名称" />
        </el-form-item>
        <el-form-item label="异常名称Kr" prop="nameKr">
          <el-input v-model="form.nameKr" placeholder="请输入异常名称" />
        </el-form-item>
        <el-form-item label="异常描述">
          <el-input v-model="form.content" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="异常描述en" prop="contentEn">
          <el-input v-model="form.contentEn" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="异常描述jp" prop="contentJp">
          <el-input v-model="form.contentJp" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="异常描述kr" prop="contentKr">
          <el-input v-model="form.contentKr" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="恢复手段" prop="recover">
          <el-input v-model="form.recover" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="恢复手段en" prop="recoverEn">
          <el-input v-model="form.recoverEn" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="恢复手段jp" prop="recoverJp">
          <el-input v-model="form.recoverJp" type="textarea" placeholder="请输入内容" />
        </el-form-item>
         <el-form-item label="恢复手段kr" prop="recoverKr">
          <el-input v-model="form.recoverKr" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="错误编号" prop="errorId">
          <el-input v-model="form.errorId" placeholder="请输入错误编号" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listDeviceError, getDeviceError, delDeviceError, addDeviceError, updateDeviceError, exportDeviceError } from "@/api/micowell/deviceError";

export default {
  name: "DeviceError",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 设备异常列表表格数据
      deviceErrorList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        type: null,
        name: null,
        nameEn: null,
        content: null,
        contentEn: null,
        recover: null,
        recoverEn: null,
        errorId: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询设备异常列表列表 */
    getList() {
      this.loading = true;
      listDeviceError(this.queryParams).then(response => {
        this.deviceErrorList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        type: null,
        name: null,
        nameEn: null,
        nameJp: null,
        nameKr: null,
        content: null,
        contentEn: null,
        contentJp: null,
        contentKr: null,
        recover: null,
        recoverEn: null,
        recoverJp: null,
        recoverKr: null,
        errorId: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备异常列表";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getDeviceError(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改设备异常列表";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateDeviceError(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addDeviceError(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除设备异常列表编号为"' + ids + '"的数据项？').then(function() {
        return delDeviceError(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有设备异常列表数据项？').then(() => {
        this.exportLoading = true;
        return exportDeviceError(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
