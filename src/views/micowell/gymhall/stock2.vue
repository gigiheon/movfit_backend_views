<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <!-- <el-form-item label="状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_stock_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <el-form-item label="SN码" prop="snCode">
        <el-input
          v-model="queryParams.snCode"
          placeholder="请输入SN码"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
       <el-form-item label="颜色" prop="color">
        <el-select
          v-model="queryParams.color"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_color_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-select
          v-model="queryParams.name"
          placeholder="请选择"
          clearable
          size="small"
        >
          <el-option
            v-for="dict in dict.type.gym_mini_type"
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
          disabled
          v-hasPermi="['gymhall:stock:add']"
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
          v-hasPermi="['gymhall:stock:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          disabled
          @click="handleDelete"
          v-hasPermi="['gymhall:stock:remove']"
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
          v-hasPermi="['gymhall:stock:export']"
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
      :data="stockList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_stock_type"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="名称" align="center" prop="name">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_mini_type"
            :value="scope.row.name"
          />
        </template>
      </el-table-column>
      <el-table-column label="颜色" align="center" prop="color">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_color_type"
            :value="scope.row.color"
          />
        </template>
      </el-table-column>

      <el-table-column label="SN码" align="center" prop="snCode" />
      <el-table-column label="售出平台" align="center" prop="sale" />
      <el-table-column label="收货人" align="center" prop="people" />
      <el-table-column label="收货人手机号" align="center" prop="phone" />
      <el-table-column label="收货地址" align="center" prop="address" />
      <el-table-column label="备注" align="center" prop="detail" />
      <!-- <el-table-column label="更新次数" align="center" prop="version" /> -->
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
            @click="handleInfo(scope.row)"
            v-hasPermi="['gymhall:stock:edit']"
            >详情</el-button
          >

          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:stock:edit']"
          >入库</el-button>

           <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleSell(scope.row)"
            v-hasPermi="['gymhall:stock:edit']"
          >售出</el-button>
         
          <!-- <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:stock:remove']"
            >删除</el-button
          > -->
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

    <el-dialog
      :title="'库存变动详情'"
      :visible.sync="info"
      width="1280px"
      height="1280px"
      append-to-body
    >
      <el-table
        v-loading="loading"
        :data="recList"
      >
        <el-table-column type="selection" width="width: 100%" height="100%" />
        <el-table-column label="状态" align="center" prop="status">
          <template slot-scope="scope">
            <dict-tag
              :options="dict.type.gym_stock_type"
              :value="scope.row.status"
            />
          </template>
        </el-table-column>
        <el-table-column label="名称" align="center" prop="name">
          <template slot-scope="scope">
            <dict-tag
              :options="dict.type.gym_mini_type"
              :value="scope.row.name"
            />
          </template>
        </el-table-column>
        <el-table-column label="颜色" align="center" prop="color">
          <template slot-scope="scope">
            <dict-tag
              :options="dict.type.gym_color_type"
              :value="scope.row.color"
            />
          </template>
        </el-table-column>

        <el-table-column label="SN码" align="center" prop="snCode" />
        <el-table-column label="售出平台" align="center" prop="sale" />
        <el-table-column label="收货人" align="center" prop="people" />
        <el-table-column label="收货人手机号" align="center" prop="phone" />
        <el-table-column label="收货地址" align="center" prop="address" />
        <el-table-column label="备注" align="center" prop="detail" />
        <el-table-column label="更新时间" align="center" prop="addTime" />
        <!-- <el-table-column label="更新次数" align="center" prop="version" /> -->
      </el-table>
    </el-dialog>

    <!-- 添加或修改库存对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择状态" clearable disabled>
            <el-option
              v-for="dict in dict.type.gym_stock_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="商品名称" prop="name">
          <el-select v-model="form.name" placeholder="请选择状态" clearable>
            <el-option
              v-for="dict in dict.type.gym_mini_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="颜色" prop="color">
          <el-select v-model="form.color" placeholder="请选择颜色" clearable>
            <el-option
              v-for="dict in dict.type.gym_color_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="SN码" prop="snCode">
          <el-input
            v-model="form.snCode"
            placeholder="请输入SN码"
            :disabled="edit"
          />
        </el-form-item>
        <el-form-item label="收货人" prop="people" v-show="form.status == '1'">
          <el-input v-model="form.people" placeholder="请输入收货人" />
        </el-form-item>
        <el-form-item
          label="收货人电话"
          prop="phone"
          v-show="form.status == '1'"
        >
          <el-input v-model="form.phone" placeholder="请输入收货人电话" />
        </el-form-item>
        <el-form-item
          label="收货地址"
          prop="address"
          v-show="form.status == '1'"
        >
          <el-input v-model="form.address" placeholder="请输入收货地址" />
        </el-form-item>
        <el-form-item
          label="售出平台"
          prop="sale"
          v-show="(form.status != '0') & (form.status != null)"
        >
          <el-input v-model="form.sale" placeholder="请输入售出平台" />
        </el-form-item>
        <el-form-item
          label="备注"
          prop="detail"
        >
          <el-input v-model="form.detail" placeholder="请输入备注" />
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
  listStock,
  getStock,
  delStock,
  addStock,
  updateStock,
  exportStock,
} from "@/api/micowell/stock";

export default {
  name: "Stock",
  dicts: ["gym_stock_type", "gym_mini_type", "gym_color_type"],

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
      // 库存表格数据
      stockList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      edit: false,
      info: false,
      recList: null,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        status: 1,
        snCode: null,
        color: null,
        name: null,
        version: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  created() {
    this.getList();
  },

  methods: {
    /** 查询库存列表 */
    getList() {
      this.loading = true;
      listStock(this.queryParams).then((response) => {
        this.stockList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.edit = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.edit = false;
      this.form = {
        id: null,
        status: null,
        snCode: null,
        updateTime: null,
        people: null,
        phone: null,
        address: null,
        detail: null,
        version: null,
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
      this.title = "添加库存";
      console.log(this.edit);
    },

    handleInfo(row) {
      this.info = true;
      this.recList = row.list;
      this.recList.forEach(element => {
        element.name = row.name;
        element.color = row.color;
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getStock(id).then((response) => {
        this.form = response.data;
        this.form.status = "0";
        this.open = true;
        this.edit = true;
        this.title = "修改库存";
      });
    },
    /** 修改按钮操作 */
    handleSell(row) {
      this.reset();
      const id = row.id || this.ids;
      getStock(id).then((response) => {
        this.form = response.data;
        this.form.status = "2";
        this.open = true;
        this.edit = true;
        this.title = "售出库存";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateStock(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addStock(this.form).then((response) => {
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
        .confirm('是否确认删除库存编号为"' + ids + '"的数据项？')
        .then(function () {
          return delStock(ids);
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
        .confirm("是否确认导出所有库存数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportStock(queryParams);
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
