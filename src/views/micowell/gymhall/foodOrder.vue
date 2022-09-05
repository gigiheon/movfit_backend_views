<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="用户id" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="商品id" prop="foodId">
        <el-input
          v-model="queryParams.foodId"
          placeholder="请输入商品id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="体验馆" prop="ghId">
          <el-select v-model="queryParams.ghId" placeholder="请选择体验馆" clearable size="small">
            <el-option
              v-for="gym in classification.ghClassList"
              :key="gym.ghId"
              :label="gym.ghName"
              :value="gym.ghId"
            />
          </el-select>
   </el-form-item>
      <el-form-item label="交易状态" prop="tradeStatus">
        <el-select v-model="queryParams.tradeStatus" placeholder="请选择交易状态" clearable size="small">
           <el-option
            v-for="dict in dict.type.gym_transaction_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="支付状态" prop="payStatus">
        <el-select v-model="queryParams.payStatus" placeholder="请选择支付状态" clearable size="small">
           <el-option
            v-for="dict in dict.type.gym_ayment_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
     
      <el-form-item label="支付时间" prop="payTime">
        <el-date-picker
          v-model="dateRange"
          size="small"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="第三方交易订单号" prop="outerTradeNo" label-width="auto">
        <el-input
          v-model="queryParams.outerTradeNo"
          placeholder="请输入第三方交易订单号"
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
          v-hasPermi="['micowell:foodOrder:add']"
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
          v-hasPermi="['micowell:foodOrder:edit']"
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
          v-hasPermi="['micowell:foodOrder:remove']"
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
          v-hasPermi="['micowell:foodOrder:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="foodOrderList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="订单id" align="center" prop="orderId" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="商品id" align="center" prop="foodId" />
      <el-table-column label="体验馆" align="center" prop="ghId"/>
      <el-table-column label="体验馆" align="center" prop="ghName"/>
      <el-table-column label="交易状态" align="center" prop="tradeStatus" >
      
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_transaction_status" :value="scope.row.tradeStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="支付状态" align="center" prop="payStatus" >
        <template slot-scope="scope">
          <dict-tag :options="dict.type.gym_ayment_status" :value="scope.row.payStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="支付时间" align="center" prop="payTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.payTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="第三方交易订单号" align="center" prop="outerTradeNo" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['micowell:foodOrder:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:foodOrder:remove']"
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

    <!-- 添加或修改体验馆订餐订单对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="商品id" prop="foodId">
          <el-input v-model="form.foodId" placeholder="请输入商品id" />
        </el-form-item>
        <el-form-item label="商品购买数量" prop="foodNum">
          <el-input v-model="form.foodNum" placeholder="请输入商品购买数量" />
        </el-form-item>
       <el-form-item label="交易状态" prop="tradeStatus">
          <el-select v-model="form.tradeStatus" placeholder="请选择交易状态" clearable size="small">
           <el-option
            v-for="dict in dict.type.gym_transaction_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value * 1"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="支付状态" prop="payStatus">
        <el-select v-model="form.payStatus" placeholder="请选择支付状态" clearable size="small">
           <el-option
            v-for="dict in dict.type.gym_ayment_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value * 1"
          />
        </el-select>
      </el-form-item>
        <el-form-item label="总金额" prop="amount">
          <el-input v-model="form.amount" placeholder="请输入总金额" />
        </el-form-item>
        <el-form-item label="支付时间" prop="payTime">
          <el-date-picker clearable size="small"
            v-model="form.payTime"
            type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="选择支付时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="第三方交易订单号" prop="outerTradeNo">
          <el-input v-model="form.outerTradeNo" placeholder="请输入第三方交易订单号" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
        <el-form-item label="体验馆Id" prop="ghId">
          <el-select v-model="form.ghId" placeholder="请选择体验馆" clearable size="small">
            <el-option
              v-for="gym in classification.ghClassList"
              :key="gym.ghId"
              :label="gym.ghName"
              :value="gym.ghId"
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
import { listFoodOrder, getFoodOrder, delFoodOrder, addFoodOrder, updateFoodOrder, exportFoodOrder } from "@/api/micowell/foodOrder";
import { listGymhall } from "@/api/micowell/gymhall";
export default {
  name: "FoodOrder",
  dicts: ['gym_transaction_status','gym_ayment_status'],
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
      // 体验馆订餐订单表格数据
      foodOrderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      dateRange: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        foodId: null,
        foodNum: null,
        tradeStatus: null,
        payStatus: null,
        amount: null,
        payTime: null,
        outerTradeNo: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        userId: [
          { required: true, message: "用户id不能为空", trigger: "blur" }
        ],
        foodId: [
          { required: true, message: "商品id不能为空", trigger: "blur" }
        ],
      },
       classification:{
        ghClassList:[]
      }
    };
  },
  created() {
    this.getList();
      this.getlistGymhall()
  },
  methods: {
     //查询所有体验馆
     getlistGymhall(){
      listGymhall().then(response => {
        this.classification.ghClassList = response.rows
        console.log(this.classification.ghClassList);
      })
    },
    /** 查询体验馆订餐订单列表 */
    getList() {
      this.loading = true;
      listFoodOrder(this.addDateRange(this.queryParams, this.dateRange)).then(response => {
        this.foodOrderList = response.rows;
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
        orderId: null,
        userId: null,
        foodId: null,
        foodNum: null,
        tradeStatus: null,
        payStatus: null,
        amount: null,
        payTime: null,
        createTime: null,
        outerTradeNo: null,
        remark: null,
        ghId:null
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
      this.dateRange = null;
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.orderId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加体验馆订餐订单";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const orderId = row.orderId || this.ids
      getFoodOrder(orderId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改体验馆订餐订单";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.orderId != null) {
            updateFoodOrder(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addFoodOrder(this.form).then(response => {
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
      const orderIds = row.orderId || this.ids;
      this.$modal.confirm('是否确认删除体验馆订餐订单编号为"' + orderIds + '"的数据项？').then(function() {
        return delFoodOrder(orderIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有体验馆订餐订单数据项？').then(() => {
        this.exportLoading = true;
        return exportFoodOrder(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
