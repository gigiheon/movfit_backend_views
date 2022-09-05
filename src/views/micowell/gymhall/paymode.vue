<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="名字" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入名字"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="当前状态" prop="status">
        <el-select
          v-model="queryParams.status"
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
          v-hasPermi="['gymhall:paymode:add']"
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
          v-hasPermi="['gymhall:paymode:edit']"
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
          v-hasPermi="['gymhall:paymode:remove']"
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
          v-hasPermi="['gymhall:paymode:export']"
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
      :data="paymodeList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="编号" align="center" prop="id" /> -->
      <el-table-column label="名字" align="center" prop="name" />
      <el-table-column label="支付方式" align="center" prop="payMode">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_play_model"
            :value="scope.row.payMode"
          />
        </template>
      </el-table-column>
      <el-table-column label="在线状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.gym_common_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="支付接口" align="center" prop="apiurl" />
      <!-- <el-table-column label="appid" align="center" prop="appid" /> -->
      <!-- <el-table-column label="证书序列号" align="center" prop="serialNumber" /> -->
      <!-- <el-table-column label="私钥" align="center" prop="privatekey" /> -->
      <!-- <el-table-column label="秘钥" align="center" prop="keyval" /> -->
      <!-- <el-table-column label="公钥" align="center" prop="publickey" /> -->
      <!-- <el-table-column label="商户id" align="center" prop="webmchid" /> -->
      <!-- <el-table-column label="回调地址" align="center" prop="noticeurl" /> -->
      <!-- <el-table-column label="支付成功地址" align="center" prop="successurl" /> -->
      <!-- <el-table-column label="内容" align="center" prop="body" /> -->

      <el-table-column label="每笔最小金额" align="center" prop="minmoney" />
      <el-table-column label="每笔最大金额" align="center" prop="maxmoney" />
      <!-- <el-table-column label="通道" align="center" prop="bankcode" /> -->
      <el-table-column label="排序" align="center" prop="sort" />
      <el-table-column label="倍数" align="center" prop="multiple" />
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
            v-hasPermi="['gymhall:paymode:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:paymode:remove']"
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

    <!-- 添加或修改支付模块对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="名字" prop="name">
          <el-input v-model="form.name" placeholder="请输入名字" />
        </el-form-item>
        <el-form-item label="支付方式" prop="payMode">
          <!-- <el-input v-model="form.payMode" placeholder="请输入付费模式" /> -->
          <el-select
            v-model="form.payMode"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_play_model"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="在线状态">
          <el-select
            v-model="form.status"
            placeholder="请选择"
            clearable
            size="small"
          >
            <el-option
              v-for="dict in dict.type.gym_common_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value * 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="支付接口" prop="apiurl">
          <el-input v-model="form.apiurl" placeholder="请输入支付接口" />
        </el-form-item>
        <el-form-item label="appid" prop="appid">
          <el-input v-model="form.appid" placeholder="请输入appid" />
        </el-form-item>
        <el-form-item label="证书序列号" prop="serialNumber">
          <el-input
            v-model="form.serialNumber"
            placeholder="请输入证书序列号"
          />
        </el-form-item>
        <el-form-item label="私钥" prop="privatekey">
          <el-input
            v-model="form.privatekey"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
        <el-form-item label="秘钥" prop="keyval">
          <el-input
            v-model="form.keyval"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
        <el-form-item label="公钥" prop="publickey">
          <el-input
            v-model="form.publickey"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
        <el-form-item label="商户id" prop="webmchid">
          <el-input v-model="form.webmchid" placeholder="请输入商户id" />
        </el-form-item>
        <el-form-item label="回调地址" prop="noticeurl">
          <el-input v-model="form.noticeurl" placeholder="请输入回调地址" />
        </el-form-item>
        <el-form-item label="支付成功地址" prop="successurl">
          <el-input
            v-model="form.successurl"
            placeholder="请输入支付成功地址"
          />
        </el-form-item>
        <el-form-item label="内容" prop="body">
          <el-input v-model="form.body" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="form.sort" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="每笔最小金额" prop="minmoney">
          <el-input v-model="form.minmoney" placeholder="请输入每笔最小金额" />
        </el-form-item>
        <el-form-item label="每笔最大金额" prop="maxmoney">
          <el-input v-model="form.maxmoney" placeholder="请输入每笔最大金额" />
        </el-form-item>
        <el-form-item label="通道" prop="bankcode">
          <el-input v-model="form.bankcode" placeholder="请输入通道" />
        </el-form-item>
        <el-form-item label="倍数" prop="multiple">
          <el-input v-model="form.multiple" placeholder="请输入倍数" />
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
  listPaymode,
  getPaymode,
  delPaymode,
  addPaymode,
  updatePaymode,
  exportPaymode,
} from "@/api/micowell/paymode";

export default {
  name: "Paymode",
  dicts: ["gym_common_status", "gym_play_model"],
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
      // 支付模块表格数据
      paymodeList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        payMode: null,
        status: null,
        apiurl: null,
        appid: null,
        serialNumber: null,
        privatekey: null,
        keyval: null,
        publickey: null,
        webmchid: null,
        noticeurl: null,
        successurl: null,
        body: null,
        sort: null,
        minmoney: null,
        maxmoney: null,
        bankcode: null,
        multiple: null,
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
    /** 查询支付模块列表 */
    getList() {
      this.loading = true;
      listPaymode(this.queryParams).then((response) => {
        this.paymodeList = response.rows;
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
        name: null,
        payMode: null,
        status: 0,
        apiurl: null,
        appid: null,
        serialNumber: null,
        privatekey: null,
        keyval: null,
        publickey: null,
        webmchid: null,
        noticeurl: null,
        successurl: null,
        body: null,
        sort: null,
        minmoney: null,
        maxmoney: null,
        bankcode: null,
        multiple: null,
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
      this.title = "添加支付模块";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getPaymode(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改支付模块";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updatePaymode(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPaymode(this.form).then((response) => {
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
        .confirm('是否确认删除支付模块编号为"' + ids + '"的数据项？')
        .then(function () {
          return delPaymode(ids);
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
        .confirm("是否确认导出所有支付模块数据项？")
        .then(() => {
          this.exportLoading = true;
          return exportPaymode(queryParams);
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
