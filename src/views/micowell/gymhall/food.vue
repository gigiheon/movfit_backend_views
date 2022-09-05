<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
    >
      <el-form-item label="菜品类别" prop="fcId">
        <el-select
          v-model="queryParams.fcId"
          placeholder="请选择菜品"
          clearable
          size="small"
        >
          <el-option
            v-for="gym in classification.footCalssList"
            :key="gym.fcId"
            :label="gym.fcName"
            :value="gym.fcId"
          />
        </el-select>
      </el-form-item>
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
      <el-form-item label="商品名称" prop="name">
        <el-input
          v-model="queryParams.foodName"
          placeholder="请输入商品名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="商品图标" prop="icon">
        <el-input
          v-model="queryParams.icon"
          placeholder="请输入商品图标"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上架状态" prop="status">
        <el-select
          v-model="queryParams.status"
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
      <el-form-item label="商品简介" prop="synopsis">
        <el-input
          v-model="queryParams.synopsis"
          placeholder="请输入商品简介"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['micowell:food:add']"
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
          v-hasPermi="['micowell:food:edit']"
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
          v-hasPermi="['micowell:food:remove']"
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
          v-hasPermi="['micowell:food:export']"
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
      :data="foodList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="菜品id" align="center" prop="foodId" />
      <el-table-column label="菜品类别id" align="center" prop="fcId" />
      <el-table-column label="体验馆id" align="center" prop="ghId" />
      <el-table-column label="商品名称" align="center" prop="foodName" />
      <el-table-column label="商品图片" align="center" prop="icon">
        <template slot-scope="scope">
          <el-popover placement="top-start" trigger="click">
            <!--trigger属性值：hover、click、focus 和 manual-->
            <a
              :href="baseImageUrl + scope.row.icon"
              target="_blank"
              title="查看最大化图片"
            >
              <img
                :src="baseImageUrl + scope.row.icon"
                style="width: 300px; height: 300px"
              />
            </a>
            <img
              slot="reference"
              :src="baseImageUrl + scope.row.icon"
              style="width: 50px; height: 50px; cursor: pointer"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="上架状态：" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_shelf_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="商品描述内容" :show-overflow-tooltip='true' align="center" prop="content" />
      <el-table-column label="商品简介" :show-overflow-tooltip='true' align="center" prop="synopsis" />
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
            v-hasPermi="['micowell:food:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:food:remove']"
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

    <!-- 添加或修改体验馆菜品对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="菜品类别" prop="fcId">
          <el-select
            v-model="form.fcId"
            placeholder="请选择菜品"
            clearable
            size="small"
          >
            <el-option
              v-for="gym in classification.footCalssList"
              :key="gym.fcId"
              :label="gym.fcName"
              :value="gym.fcId"
            />
          </el-select>
        </el-form-item>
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
        <el-form-item label="商品名称" prop="foodName">
          <el-input v-model="form.foodName" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="商品图标" prop="icon">
          <imageUpload v-model="form.icon" :limit="1" />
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
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="商品描述内容">
          <editor v-model="form.content" :min-height="192" />
        </el-form-item>
        <el-form-item label="商品简介" prop="synopsis">
          <el-input v-model="form.synopsis" placeholder="请输入商品简介" />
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
  listFood,
  getFood,
  delFood,
  addFood,
  updateFood,
  exportFood,
} from "@/api/micowell/food";
import { listGymhall } from "@/api/micowell/gymhall";
import { listFoodCategory } from "@/api/micowell/foodCategory";
export default {
  name: "Food",
  dicts: ["gym_shelf_status"],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      baseImageUrl: process.env.VUE_APP_BASE_IMAGE_API,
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
      // 体验馆菜品表格数据
      foodList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        fcId: null,
        ghId: null,
        foodName: null,
        icon: null,
        status: null,
        money: null,
        oldMoney: null,
        content: null,
        synopsis: null,
        specs: null,
        sort: null,
        salesVolume: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      classification: {
        ghClassList: [],
        footCalssList: [],
      },
    };
  },
  created() {
    this.getList();
    this.getlistGymhall();
  },
  methods: {
    /** 查询体验馆菜品列表 */
    getList() {
      this.loading = true;
      listFood(this.queryParams).then((response) => {
        this.foodList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    getlistGymhall() {
      listGymhall().then((response) => {
        this.classification.ghClassList = response.rows;
      });
      listFoodCategory().then((response) => {
        this.classification.footCalssList = response.rows;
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
        foodId: null,
        fcId: null,
        ghId: null,
        name: null,
        icon: null,
        status: null,
        money: null,
        oldMoney: null,
        content: null,
        synopsis: null,
        specs: null,
        sort: null,
        salesVolume: null,
        createTime: null,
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
      this.ids = selection.map((item) => item.foodId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加体验馆菜品";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const foodId = row.foodId || this.ids;
      getFood(foodId).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改体验馆菜品";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.foodId != null) {
            updateFood(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addFood(this.form).then((response) => {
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
      const foodIds = row.foodId || this.ids;
      this.$modal
        .confirm('是否确认删除体验馆菜品编号为"' + foodIds + '"的数据项？')
        .then(function () {
          return delFood(foodIds);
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
        .confirm("是否确认导出所有体验馆菜品数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportFood(queryParams);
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
