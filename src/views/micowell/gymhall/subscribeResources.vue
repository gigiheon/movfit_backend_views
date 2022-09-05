<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
    >
      <el-form-item label="体验馆" prop="ghId">
        <el-select
          v-model="queryParams.ghId"
          placeholder="请选择体验馆"
          clearable
          size="small"
        >
          <el-option
            v-for="gym in classification.ghClassList"
            :key="gym.ghId"
            :label="gym.ghName"
            :value="gym.ghId"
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
          v-hasPermi="['micowell:subscribeResources:add']"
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
          v-hasPermi="['micowell:subscribeResources:edit']"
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
          v-hasPermi="['micowell:subscribeResources:remove']"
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
          v-hasPermi="['micowell:subscribeResources:export']"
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
      :data="subscribeResourcesList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="资源id" align="center" prop="resId" />
      <el-table-column label="体验馆id" align="center" prop="ghId" />
      <el-table-column
        label="开始时间"
        align="center"
        prop="startTime"
        width="180"
      >
      </el-table-column>
      <el-table-column
        label="结束时间"
        align="center"
        prop="endTime"
        width="180"
      >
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
            v-hasPermi="['micowell:subscribeResources:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:subscribeResources:remove']"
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

    <!-- 添加或修改预约健身资源对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="体验馆" prop="ghId">
          <el-select
            v-model="form.ghId"
            placeholder="请选择体验馆"
            clearable
            size="small"
          >
            <el-option
              v-for="gym in classification.ghClassList"
              :key="gym.ghId"
              :label="gym.ghName"
              :value="gym.ghId"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="预约时间">
          <el-time-picker
            is-range
            v-model="times"
            :picker-options="{
              start: '00:00:00',
              end: '23:59:59',
            }"
            value-format="HH:mm:ss"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            placeholder="选择时间范围"
          >
          </el-time-picker>
        </el-form-item>

        <!-- <el-form-item label="结束时间">
          <el-time-select
            placeholder="结束时间"
            v-model="times.endTime"
            :picker-options="{
              start: '00:00:00',
              end: '23:30:00',
            }"
          >
          </el-time-select>
        </el-form-item> -->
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
  listSubscribeResources,
  getSubscribeResources,
  delSubscribeResources,
  addSubscribeResources,
  updateSubscribeResources,
  exportSubscribeResources,
} from "@/api/micowell/subscribeResources";
import { listGymhall } from "@/api/micowell/gymhall";
export default {
  name: "SubscribeResources",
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
      // 预约健身资源表格数据
      subscribeResourcesList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ghId: null,
        startTime: null,
        endTime: null,
      },
      // 表单参数
      form: {},
      times: '',
      // 表单校验
      rules: {},
      classification: {
        ghClassList: [],
      },
    };
  },
  created() {
    this.getList();
    this.getlistGymhall();
  },
  methods: {
    //查询所有体验馆
    getlistGymhall() {
      listGymhall().then((response) => {
        this.classification.ghClassList = response.rows;
      });
    },
    /** 查询预约健身资源列表 */
    getList() {
      this.loading = true;
      listSubscribeResources(this.queryParams).then((response) => {
        this.subscribeResourcesList = response.rows;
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
        resId: null,
        ghId: null,
        startTime: null,
        endTime: null,
      };
      this.clearanceTime();
      this.resetForm("form");
    },
    clearanceTime() {
      this.times = '';
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.clearanceTime();
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.resId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加预约健身资源";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const resId = row.resId || this.ids;
      getSubscribeResources(resId).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改预约健身资源";
      });
    },
    /** 提交按钮 */
    submitForm() {
      (this.form.startTime = this.times[0]),
        (this.form.endTime = this.times[1]),
        this.$refs["form"].validate((valid) => {
          if (valid) {
            if (this.form.resId != null) {
              updateSubscribeResources(this.form).then((response) => {
                this.$modal.msgSuccess("修改成功");
                this.open = false;
                this.getList();
              });
            } else {
              addSubscribeResources(this.form).then((response) => {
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
      const resIds = row.resId || this.ids;
      this.$modal
        .confirm('是否确认删除预约健身资源编号为"' + resIds + '"的数据项？')
        .then(function () {
          return delSubscribeResources(resIds);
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
        .confirm("是否确认导出所有预约健身资源数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportSubscribeResources(queryParams);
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
