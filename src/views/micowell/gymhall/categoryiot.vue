<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="物联网名称" prop="iotTitle">
        <el-input
          v-model="queryParams.iotTitle"
          placeholder="请输入物联网名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

      <el-form-item label="排序" prop="iotSort">
        <el-input
          v-model="queryParams.iotSort"
          placeholder="请输入排序"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="在线状态">
        <el-select
          v-model="queryParams.iotStatus"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_common_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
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
          v-hasPermi="['gymhall:iot:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['gymhall:iot:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['gymhall:iot:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          :loading="exportLoading"
          @click="handleExport"
          v-hasPermi="['gymhall:iot:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="iotList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="物联网名称" align="center" prop="iotTitle" />
      <el-table-column label="物联网内容" align="center" prop="iotContent" />
      <el-table-column label="图标" align="center" prop="iotIcon">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.iotIcon"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.iotIcon"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.iotIcon"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="类型" align="center" prop="iotType" />
      <el-table-column label="排序" align="center" prop="iotSort" />
      <el-table-column label="在线状态" align="center" prop="iotStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_common_status"
            :value="scope.row.iotStatus"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:iot:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:iot:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改物联网类别对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="物联网名称" prop="iotTitle">
          <el-input v-model="form.iotTitle" placeholder="请输入物联网名称" />
        </el-form-item>

        <el-form-item label="物联网内容">
          <el-input v-model="form.iotContent" :min-height="192" />
        </el-form-item>
        <el-form-item label="图标" prop="iotIcon">
          <imageUpload v-model="form.iotIcon" :limit="1" />
        </el-form-item>
        <el-form-item label="类型" prop="iotType">
          <el-input v-model="form.iotType" placeholder="请输入类别类型 1力量" />
        </el-form-item>
        <el-form-item label="排序" prop="iotSort">
          <el-input v-model="form.iotSort" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="在线状态">
          <el-select
            v-model="form.iotStatus"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_common_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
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
import {
  listIot,
  getIot,
  delIot,
  addIot,
  updateIot,
  exportIot,
} from "@/api/micowell/categoryiot";
import importTable from "../../tool/gen/importTable.vue";

export default {
  components: { importTable },
  name: "Iot",
  dicts: ["gym_common_status"],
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
      // 物联网类别表格数据
      iotList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        iotTitle: null,
        iotContent: null,
        iotIcon: null,
        iotType: null,
        iotSort: null,
        iotStatus: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        iotTitle: [
          { required: true, message: "物联网名称不能为空", trigger: "blur" },
        ],
        iotContent: [
          { required: true, message: "物联网内容不能为空", trigger: "blur" },
        ],
        iotSort: [{ required: true, message: "排序不能为空", trigger: "blur" }],
      },
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询物联网类别列表 */
    getList() {
      this.loading = true;
      listIot(this.queryParams).then((response) => {
        this.iotList = response.rows;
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
        iotTitle: null,
        iotContent: null,
        iotIcon: null,
        iotType: null,
        iotSort: null,
        iotStatus: "0",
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
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加物联网类别";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getIot(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改物联网类别";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateIot(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addIot(this.form).then((response) => {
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
      this.$modal
        .confirm('是否确认删除物联网类别编号为"' + ids + '"的数据项？')
        .then(function () {
          return delIot(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal
        .confirm("是否确认导出所有物联网类别数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportIot(queryParams);
        })
        .then((response) => {
          this.$download.name(response.msg);
          this.exportLoading = false;
        })
        .catch(() => {});
    },
  },
};
</script>
