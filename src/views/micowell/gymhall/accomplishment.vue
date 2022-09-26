<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="成就类型" prop="type">
        <el-select
          v-model="queryParams.type"
          placeholder="请选择成就类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_accomplishment_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="数值类型" prop="valueType">
        <el-select
          v-model="queryParams.valueType"
          placeholder="请选择数值类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_value_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="等级" prop="level">
        <el-input
          v-model="queryParams.level"
          placeholder="请输入等级"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="成就名称" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入成就名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上架状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_shelf_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="活动id 预留字段" prop="activityId">
        <el-input
          v-model="queryParams.activityId"
          placeholder="请输入活动id 预留字段"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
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
          v-hasPermi="['gymhall:accomplishment:add']"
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
          v-hasPermi="['gymhall:accomplishment:edit']"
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
          v-hasPermi="['gymhall:accomplishment:remove']"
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
          v-hasPermi="['gymhall:accomplishment:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="accomplishmentList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="成就类型" align="center" prop="type">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_accomplishment_type"
            :value="scope.row.type"
          />
        </template>
      </el-table-column>
      <el-table-column label="目标达成值" align="center" prop="targetValue" />
      <el-table-column label="数值类型" align="center" prop="valueType">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_value_type"
            :value="scope.row.valueType"
          />
        </template>
      </el-table-column>
      <el-table-column label="递进等级" align="center" prop="level" />
      <el-table-column label="成就介绍" align="center" prop="introduce" />
      <el-table-column label="成就介绍en" align="center" prop="introduceEn" />
      <el-table-column label="成就名称" align="center" prop="title" />
      <el-table-column label="成就名称en" align="center" prop="titleEn" />
      <el-table-column label="上架状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_shelf_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="活动id" align="center" prop="activityId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:accomplishment:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:accomplishment:remove']"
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

    <!-- 添加或修改成就对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="成就类型" prop="type">
          <el-select
          v-model="form.type"
          placeholder="请选择成就类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_accomplishment_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
        </el-form-item>
        <el-form-item label="目标达成值" prop="targetValue">
          <el-input v-model="form.targetValue" placeholder="请输入目标达成值" />
        </el-form-item>
        <el-form-item label="数值类型" prop="valueType">
           <el-select
          v-model="form.valueType"
          placeholder="请选择数值类型"
          clearable
        >
          <el-option
            v-for="dict in dict.type.gym_value_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          ></el-option>
        </el-select>
        </el-form-item>
        <el-form-item label="递进等级" prop="level">
          <el-input v-model="form.level" placeholder="请输入递进等级" />
        </el-form-item> 
        <el-form-item label="成就介绍" prop="introduce">
          <el-input v-model="form.introduce" placeholder="请输入成就介绍" />
        </el-form-item>
        <el-form-item label="成就介绍en" prop="introduceEn">
          <el-input v-model="form.introduceEn" placeholder="请输入成就介绍en" />
        </el-form-item>
         <el-form-item label="成就介绍Jp" prop="introduceJp">
          <el-input v-model="form.introduceJp" placeholder="请输入成就介绍Jp" />
        </el-form-item>
         <el-form-item label="成就介绍Kr" prop="introduceKr">
          <el-input v-model="form.introduceKr" placeholder="请输入成就介绍Kr" />
        </el-form-item>
        <el-form-item label="成就名称" prop="title">
          <el-input v-model="form.title" placeholder="请输入成就名称" />
        </el-form-item>
        <el-form-item label="成就名称en" prop="titleEn">
          <el-input v-model="form.titleEn" placeholder="请输入成就名称en" />
        </el-form-item>
        <el-form-item label="成就名称Jp" prop="titleJp">
          <el-input v-model="form.titleJp" placeholder="请输入成就名称Jp" />
        </el-form-item>
        <el-form-item label="成就名称Kr" prop="titleKr">
          <el-input v-model="form.titleKr" placeholder="请输入成就名称Kr" />
        </el-form-item>
         <el-form-item label="上架状态">
          <el-select
            v-model="form.status"
            placeholder="请选择上架状态"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_shelf_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="活动id" prop="activityId">
          <el-input v-model="form.activityId" placeholder="请输入活动id" />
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
import { listAccomplishment, getAccomplishment, delAccomplishment, addAccomplishment, updateAccomplishment, exportAccomplishment } from "@/api/micowell/accomplishment";

export default {
  name: "Accomplishment",
  dicts: [
    "gym_shelf_status",
    "gym_value_type",
    "gym_accomplishment_type"
  ],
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
      // 成就表格数据
      accomplishmentList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        type: null,
        targetValue: null,
        valueType: null,
        level: null,
        introduce: null,
        introduceEn: null,
        title: null,
        titleEn: null,
        status: null,
        activityId: null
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
    /** 查询成就列表 */
    getList() {
      this.loading = true;
      listAccomplishment(this.queryParams).then(response => {
        this.accomplishmentList = response.rows;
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
        createTime: null,
        targetValue: null,
        valueType: null,
        level: null,
        introduce: null,
        introduceEn: null,
        introduceJp: null,
        introduceKr: null,
        title: null,
        titleEn: null,
        titleJp: null,
        titleKr: null,
        status: null,
        activityId: null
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
      this.title = "添加成就";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getAccomplishment(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改成就";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateAccomplishment(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addAccomplishment(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除成就编号为"' + ids + '"的数据项？').then(function() {
        return delAccomplishment(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有成就数据项？').then(() => {
        this.exportLoading = true;
        return exportAccomplishment(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
