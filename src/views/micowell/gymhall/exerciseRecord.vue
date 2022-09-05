<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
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
      <el-form-item label="设备编号" prop="nameKey">
        <el-input
          v-model="queryParams.nameKey"
          placeholder="请输入设备编号"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="用户id" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="力量" prop="power">
        <el-input
          v-model="queryParams.power"
          placeholder="请输入力量"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
     <el-form-item label="训练时间">
          <el-date-picker
            v-model="times.modlForm"
            size="small"
            style="width: 240px"
            value-format="yyyy-MM-dd HH:mm:ss"
            type="datetimerange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          ></el-date-picker>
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
          v-hasPermi="['micowell:exerciseRecord:add']"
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
          v-hasPermi="['micowell:exerciseRecord:edit']"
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
          v-hasPermi="['micowell:exerciseRecord:remove']"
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
          v-hasPermi="['micowell:exerciseRecord:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="exerciseRecordList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="用户锻炼记录id" align="center" prop="exerciseId" />
      <el-table-column label="体验馆id" align="center" prop="ghId" />
      <el-table-column label="设备编号" align="center" prop="nameKey" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="力量" align="center" prop="power" />
      <el-table-column label="锻炼开始时间" align="center" prop="startTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.startTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="锻炼结束时间" align="center" prop="endTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['micowell:exerciseRecord:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['micowell:exerciseRecord:remove']"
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

    <!-- 添加或修改体验馆锻炼记录对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal = "false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="体验馆" prop="ghId">
          <el-select v-model="form.ghId" placeholder="请选择体验馆" clearable size="small">
          <el-option
            v-for="gym in classification.ghClassList"
            :key="gym.ghId"
            :label="gym.ghName"
            :value="gym.ghId"
          />
        </el-select>
      </el-form-item>
        <el-form-item label="设备编号" prop="nameKey">
          <el-input v-model="form.nameKey" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="力量" prop="power">
          <el-input v-model="form.power" placeholder="请输入力量" />
        </el-form-item>
        <el-form-item label="训练时间">
          <el-date-picker
            v-model="times.dialogForm"
            size="small"
            style="width: 240px"
            type="datetimerange"
            value-format="yyyy-MM-dd HH:mm:ss"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          ></el-date-picker>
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
import { listExerciseRecord, getExerciseRecord, delExerciseRecord, addExerciseRecord, updateExerciseRecord, exportExerciseRecord } from "@/api/micowell/exerciseRecord";
import { listGymhall } from "@/api/micowell/gymhall";
export default {
  name: "ExerciseRecord",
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
      // 体验馆锻炼记录表格数据
      exerciseRecordList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ghId: null,
        nameKey: null,
        userId: null,
        calorie: null,
        power: null,
        startTime: null,
        endTime: null
      },
      // 表单参数
      form: {
        
      },
      times:{
        modlForm:'',
        dialogForm:''
      },
      // 表单校验
      rules: {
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
      })
    },
    /** 查询体验馆锻炼记录列表 */
    getList() {
      this.loading = true;
      // console.log(Foot);
       if(this.times.modlForm != null){
          let fDate = this.getDate(this.times.modlForm.toString());
          this.queryParams.startTime = fDate.startTime;
          this.queryParams.endTime = fDate.endTime;
        }else{
          this.queryParams.startTime = null
          this.queryParams.endTime = null
        }
      listExerciseRecord(this.queryParams).then(response => {
        this.exerciseRecordList = response.rows;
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
        exerciseId: null,
        ghId: null,
        nameKey: null,
        userId: null,
        calorie: null,
        power: null,
        startTime: null,
        endTime: null
      };
      this.clearanceTime();
      this.resetForm("form");
    },
    clearanceTime(){
      this.times.modlForm = '';
      this.times.dialogForm = '';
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
      this.ids = selection.map(item => item.exerciseId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加体验馆锻炼记录";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const exerciseId = row.exerciseId || this.ids
      getExerciseRecord(exerciseId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改体验馆锻炼记录";
      });
    },
    /** 提交按钮  modlForm:[],dialogForm:[],*/
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          console.log(this.form);
          if (this.exerciseId != null) {
            updateExerciseRecord(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            if(this.times.dialogForm != null && this.times.dialogForm.length < 2 && this.times.dialogForm[0] != ''){
              console.log("进来了");
              let fDate = this.getDate(this.times.dialogForm.toString());
              this.$set(this.form,'startTime',fDate.startTime);
              this.$set(this.form,'endTime',fDate.endTime)
            }
            addExerciseRecord(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    getDate(date){
      let fDate={startTime:'',endTime:''}
      let str = date.split(',')
      fDate.startTime = str[0];
      fDate.endTime = str[1];
      return fDate
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const exerciseIds = row.exerciseId || this.ids;
      this.$modal.confirm('是否确认删除体验馆锻炼记录编号为"' + exerciseIds + '"的数据项？').then(function() {
        return delExerciseRecord(exerciseIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$modal.confirm('是否确认导出所有体验馆锻炼记录数据项？').then(() => {
        this.exportLoading = true;
        return exportExerciseRecord(queryParams);
      }).then(response => {
        this.$download.name(response.msg);
        this.exportLoading = false;
      }).catch(() => {});
    }
  }
};
</script>
