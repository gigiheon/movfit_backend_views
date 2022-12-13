<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="分类名称" prop="iotName">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入分类名称"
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
          v-hasPermi="['micowell:iotCategory:add']"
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
          v-hasPermi="['micowell:iotCategory:edit']"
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
          v-hasPermi="['micowell:iotCategory:remove']"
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
          v-hasPermi="['micowell:iotCategory:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="iotCategoryList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />      
      <el-table-column label="封面图" align="center" prop="image">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.image"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.image"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.image"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="分类名称" align="center" prop="iotName" />
      <el-table-column label="描述" align="center" prop="iotDesc" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['micowell:iotCategory:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:iotCategory:remove']"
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

    <!-- 添加或修改设备类别对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="分类名称" prop="iotName">
          <el-input v-model="form.iotName" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="英文分类名称" prop="iotNameEn">
          <el-input v-model="form.iotNameEn" placeholder="请输入英文分类名称" />
        </el-form-item>
        <el-form-item label="日文分类名称" prop="iotNameJp">
          <el-input v-model="form.iotNameJp" placeholder="请输入日文分类名称" />
        </el-form-item>
        <el-form-item label="韩文分类名称" prop="iotNameKr">
          <el-input v-model="form.iotNameKr" placeholder="请输入韩文分类名称" />
        </el-form-item>
        <el-form-item label="封面图" prop="image">
          <imageUpload v-model="form.image" :limit="1" />
          <!-- physical_position -->
        </el-form-item>
        <el-form-item label="描述" prop="iotDesc">
          <el-input 
            type="textarea" v-model="form.iotDesc" 
            :rows="5" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="英文描述" prop="iotDescEn">
          <el-input 
            type="textarea" v-model="form.iotDescEn" 
            :rows="5" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="日文描述" prop="iotDescJp">
          <el-input 
            type="textarea" v-model="form.iotDescJp" 
            :rows="5" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="韩文描述" prop="iotDescKr">
          <el-input 
            type="textarea" v-model="form.iotDescKr" 
            :rows="5" placeholder="请输入描述" />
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
import { listIotCategory, getIotCategory, delIotCategory, addIotCategory, updateIotCategory, exportIotCategory } from "@/api/micowell/iotCategory";

export default {
  name: "IotCategory",
  data() {
    return {
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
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
      // 设备类别表格数据
      iotCategoryList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        iotName: null,
        iotDesc: null,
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
    /** 查询设备类别列表 */
    getList() {
      this.loading = true;
      listIotCategory(this.queryParams).then(response => {
        this.iotCategoryList = response.rows;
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
        iotCategoryId: null,
        iotName: null,
        iotNameEn: null,
        iotNameKr: null,
        iotNameJp: null,
        iotDesc: null,
        iotDescEn: null,
        iotDescKr: null,
        iotDescJp: null,
        createTime: null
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
      this.ids = selection.map(item => item.iotCategoryId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备类别";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const iotCategoryId = row.iotCategoryId || this.ids
      getIotCategory(iotCategoryId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改设备类别";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.iotCategoryId != null) {
            updateIotCategory(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addIotCategory(this.form).then(response => {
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
      const iotCategoryIds = row.iotCategoryId || this.ids;
      this.$modal.confirm('是否确认删除设备类别编号为"' + iotCategoryIds + '"的数据项？').then(function() {
        return delIotCategory(iotCategoryIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有设备类别数据项？').then(() => {
        this.exportLoading = true;
        return exportIotCategory(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
