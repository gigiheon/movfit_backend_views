<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="用户id" prop="userid">
        <el-input
          v-model="queryParams.userid"
          placeholder="请输入用户id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="APP类型" prop="appType">
        <el-select v-model="queryParams.appType" placeholder="请选择APP类型" clearable size="small">
          <el-option
            v-for="dict in dict.type.gym_app_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="支付id" prop="payid">
        <el-input
          v-model="queryParams.payid"
          placeholder="请输入支付id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="标题en" prop="titleEn">
        <el-input
          v-model="queryParams.titleEn"
          placeholder="请输入标题en"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="支付批次号" prop="paycode">
        <el-input
          v-model="queryParams.paycode"
          placeholder="请输入支付批次号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="第三方交易编号" prop="trancode">
        <el-input
          v-model="queryParams.trancode"
          placeholder="请输入第三方交易编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="金额" prop="money">
        <el-input
          v-model="queryParams.money"
          placeholder="请输入金额"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="支付金额" prop="moneyPay">
        <el-input
          v-model="queryParams.moneyPay"
          placeholder="请输入支付金额"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="优惠金额" prop="moneyDis">
        <el-input
          v-model="queryParams.moneyDis"
          placeholder="请输入优惠金额"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="支付方式" prop="payMode">
        <el-input
          v-model="queryParams.payMode"
          placeholder="请输入支付方式"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="事件方式" prop="eventMode">
        <el-input
          v-model="queryParams.eventMode"
          placeholder="请输入事件方式"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="支付状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择支付状态" clearable size="small">
          <el-option
            v-for="dict in dict.type.gym_transaction_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="支付时间" prop="payTime">
        <el-date-picker clearable size="small"
          v-model="queryParams.payTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="选择支付时间">
        </el-date-picker>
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
          v-hasPermi="['gymhall:payDetailMini:add']"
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
          v-hasPermi="['gymhall:payDetailMini:edit']"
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
          v-hasPermi="['gymhall:payDetailMini:remove']"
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
          v-hasPermi="['gymhall:payDetailMini:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="payDetailMiniList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="支付时间" align="center" prop="id" />
      <el-table-column label="用户id" align="center" prop="userid" />
      <el-table-column label="APP类型" align="center" prop="appType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_app_type" :value="scope.row.appType"/>
        </template>
      </el-table-column>
      <el-table-column label="支付id" align="center" prop="payid" />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="标题en" align="center" prop="titleEn" />
      <el-table-column label="支付批次号" align="center" prop="paycode" />
      <el-table-column label="第三方交易编号" align="center" prop="trancode" />
      <el-table-column label="数据" align="center" prop="ruleData" />
      <el-table-column label="金额" align="center" prop="money" />
      <el-table-column label="支付金额" align="center" prop="moneyPay" />
      <el-table-column label="优惠金额" align="center" prop="moneyDis" />
      <el-table-column label="支付方式" align="center" prop="payMode" />
      <el-table-column label="事件方式" align="center" prop="eventMode" />
      <el-table-column label="支付状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_transaction_status" :value="scope.row.status"/>
        </template>
      </el-table-column>
      <el-table-column label="支付时间" align="center" prop="payTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.payTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:payDetailMini:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:payDetailMini:remove']"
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

    <!-- 添加或修改用户支付记录对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户id" prop="userid">
          <el-input v-model="form.userid" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="APP类型" prop="appType">
          <el-select v-model="form.appType" placeholder="请选择APP类型">
            <el-option
              v-for="dict in dict.type.gym_app_type"
              :key="dict.value"
              :label="dict.label"
              :value="parseInt(dict.value)"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="支付id" prop="payid">
          <el-input v-model="form.payid" placeholder="请输入支付id" />
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="标题en" prop="titleEn">
          <el-input v-model="form.titleEn" placeholder="请输入标题en" />
        </el-form-item>
        <el-form-item label="支付批次号" prop="paycode">
          <el-input v-model="form.paycode" placeholder="请输入支付批次号" />
        </el-form-item>
        <el-form-item label="第三方交易编号" prop="trancode">
          <el-input v-model="form.trancode" placeholder="请输入第三方交易编号" />
        </el-form-item>
        <el-form-item label="数据" prop="ruleData">
          <el-input v-model="form.ruleData" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="金额" prop="money">
          <el-input v-model="form.money" placeholder="请输入金额" />
        </el-form-item>
        <el-form-item label="支付金额" prop="moneyPay">
          <el-input v-model="form.moneyPay" placeholder="请输入支付金额" />
        </el-form-item>
        <el-form-item label="优惠金额" prop="moneyDis">
          <el-input v-model="form.moneyDis" placeholder="请输入优惠金额" />
        </el-form-item>
        <el-form-item label="支付方式" prop="payMode">
          <el-input v-model="form.payMode" placeholder="请输入支付方式" />
        </el-form-item>
        <el-form-item label="事件方式" prop="eventMode">
          <el-input v-model="form.eventMode" placeholder="请输入事件方式" />
        </el-form-item>
        <el-form-item label="支付状态">
          <el-radio-group v-model="form.status">
            <el-radio
              v-for="dict in dict.type.gym_transaction_status"
              :key="dict.value"
              :label="dict.value"
            >{{dict.label}}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="支付时间" prop="payTime">
          <el-date-picker clearable size="small"
            v-model="form.payTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择支付时间">
          </el-date-picker>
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
import { listPayDetailMini, getPayDetailMini, delPayDetailMini, addPayDetailMini, updatePayDetailMini, exportPayDetailMini } from "@/api/micowell/payDetailMini";

export default {
  name: "PayDetailMini",
  dicts: ['gym_app_type', 'gym_transaction_status'],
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
      // 用户支付记录表格数据
      payDetailMiniList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userid: null,
        appType: null,
        payid: null,
        title: null,
        titleEn: null,
        paycode: null,
        trancode: null,
        ruleData: null,
        money: null,
        moneyPay: null,
        moneyDis: null,
        payMode: null,
        eventMode: null,
        status: null,
        payTime: null,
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
    /** 查询用户支付记录列表 */
    getList() {
      this.loading = true;
      listPayDetailMini(this.queryParams).then(response => {
        this.payDetailMiniList = response.rows;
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
        userid: null,
        appType: null,
        payid: null,
        title: null,
        titleEn: null,
        paycode: null,
        trancode: null,
        ruleData: null,
        money: null,
        moneyPay: null,
        moneyDis: null,
        payMode: null,
        eventMode: null,
        status: "0",
        payTime: null,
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
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加用户支付记录";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPayDetailMini(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改用户支付记录";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePayDetailMini(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPayDetailMini(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除用户支付记录编号为"' + ids + '"的数据项？').then(function() {
        return delPayDetailMini(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有用户支付记录数据项？').then(() => {
        this.exportLoading = true;
        return exportPayDetailMini(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
