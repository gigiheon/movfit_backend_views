<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="设备型号" prop="deviceId">
        <el-input v-model="queryParams.deviceId" placeholder="请输入设备型号" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="物理地址mac" prop="mac">
        <el-input v-model="queryParams.mac" placeholder="请输入物理地址mac" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="蓝牙名称" prop="blueTooth">
        <el-input v-model="queryParams.blueTooth" placeholder="请输入蓝牙名称" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="sn" prop="snCode">
        <el-input v-model="queryParams.snCode" placeholder="请输入sn" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="长线电机" prop="omachinerySn">
        <el-input v-model="queryParams.omachinerySn" placeholder="请输入长线电机" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="短线电机" prop="tmachinerySn">
        <el-input v-model="queryParams.tmachinerySn" placeholder="请输入短线电机" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="电路板序列号" prop="circuitBoardSn">
        <el-input v-model="queryParams.circuitBoardSn" placeholder="请输入电路板序列号" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="电池序列号" prop="batterySn">
        <el-input v-model="queryParams.batterySn" placeholder="请输入电池序列号" clearable size="small"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="开始时间" prop="produceStartTime">
        <el-date-picker clearable size="small" v-model="queryParams.produceStartTime" type="date"
          value-format="yyyy-MM-dd" placeholder="选择开始时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="结束时间" prop="produceEndTime">
        <el-date-picker clearable size="small" v-model="queryParams.produceEndTime" type="date"
          value-format="yyyy-MM-dd" placeholder="选择结束时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="设备状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择设备状态" clearable size="small">
          <el-option v-for="dict in dict.type.sys_normal_disable" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['gymhall:device:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['gymhall:device:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['gymhall:device:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" :loading="exportLoading"
          @click="handleExport" v-hasPermi="['gymhall:device:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="deviceList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="设备表" align="center" prop="id" /> -->
      <el-table-column label="设备型号" align="center" prop="deviceId" />
      <el-table-column label="物理地址mac" align="center" prop="mac" />
      <el-table-column label="条形码" align="center" prop="snCode" />
      <el-table-column label="蓝牙名称" align="center" prop="blueTooth" />
      <el-table-column label="长线电机" align="center" prop="omachinerySn" />
      <el-table-column label="短线电机" align="center" prop="tmachinerySn" />
      <el-table-column label="电池序列号" align="center" prop="batterySn" />
      <el-table-column label="电路板" align="center" prop="circuitBoardSn" />
       <el-table-column label="视频地址" align="center" prop="videoUrl" />
      <el-table-column label="生产时间" align="center" prop="produceTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.produceTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="设备状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_normal_disable" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['gymhall:device:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleRecord(scope.row)"
            v-hasPermi="['gymhall:device:edit']">录制</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['gymhall:device:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改设备列表对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body :close-on-click-modal="false">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="设备型号" prop="deviceId">
          <el-select v-model="form.deviceId" placeholder="请选择设备型号" clearable>
            <el-option v-for="item in deviceInfoList" :key="item.id" :label="item.deviceId" :value="item.deviceId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="物理地址mac" prop="mac">
          <el-input v-model="form.mac" placeholder="请输入物理地址mac" />
        </el-form-item>
        <el-form-item label="蓝牙名称" prop="blueTooth">
          <el-input v-model="form.blueTooth" placeholder="请输入蓝牙名称" />
        </el-form-item>
        <el-form-item label="SN码" prop="snCode">
          <el-input v-model="form.snCode" placeholder="请输入SN码" />
        </el-form-item>
        <el-form-item label="长线电机" prop="snCode">
          <el-input v-model="form.omachinerySn" placeholder="请输入长线电机" />
        </el-form-item>
        <el-form-item label="短线电机" prop="snCode">
          <el-input v-model="form.tmachinerySn" placeholder="请输入短线电机码" />
        </el-form-item>
        <el-form-item label="电池序列号" prop="snCode">
          <el-input v-model="form.batterySn" placeholder="请输入电池序列号" />
        </el-form-item>
        <el-form-item label="电路板序列号" prop="snCode">
          <el-input v-model="form.circuitBoardSn" placeholder="请输入电路板序列号" />
        </el-form-item>
        <el-form-item label="视频路径地址" prop="videoUrl">
          <el-input v-model="form.videoUrl" placeholder="请输入视频路径地址" />
        </el-form-item>

        <el-form-item label="生产时间" prop="produceTime">
          <el-date-picker clearable size="small" v-model="form.produceTime" value-format="yyyy-MM-dd" type="date"
            placeholder="选择生产时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="设备状态">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in dict.type.sys_normal_disable" :key="dict.value" :label="dict.value">{{dict.label}}
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <el-dialog class="videoDialog" title="视频录制" :visible.sync="recordOpen" width="1400px" append-to-body :close-on-click-modal="false">
      <button class="openBtn" @click="logopen">打开摄像头</button>

      <video playsinline src="" class="myCamera" id="myCamera" ref="myCamera"></video>
      <div class="starting videoBtn" @click="starting" v-if="isStart">
        <i class="iconfont icon-luzhi">开始</i>
        <!--此处可换成图片或者按钮-->
      </div>
      <div class="stopping videoBtn" v-else @click="stopping">
        <i class="iconfont icon-tingzhi">结束</i>
        <!--此处可换成图片或者按钮-->
      </div>
     <!-- <el-button round size="mini" class="outVideo">退出</el-button>
      <el-button round size="mini" class="nextQuestion">跳过</el-button> -->

    </el-dialog>

  </div>
</template>

<script>
  import {
    listDevice,
    getDevice,
    delDevice,
    addDevice,
    updateDevice,
    exportDevice
  } from "@/api/micowell/device";
  import {
    listDeviceInfo
  } from "@/api/micowell/deviceInfo";
  import RecordRTC from 'recordrtc'
  export default {
    name: "Device",
    dicts: ['sys_normal_disable'],
    data() {
      return {
        isStart: true,
        recordOpen:false,
        videoRow:null,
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
        // 设备列表表格数据
        deviceList: [],
        // 型号列表表格数据
        deviceInfoList: [],
        // 弹出层标题
        title: "",
        // 是否显示弹出层
        open: false,
        // 查询参数
        queryParams: {
          pageNum: 1,
          pageSize: 10,
          deviceId: null,
          mac: null,
          produceTime: null,
          produceEndTime: null,
          produceStartTime: null,
          batterySn: null,
          circuitBoardSn: null,
          omachinerySn: null,
          tmachinerySn: null,
          status: null,
          addTime: null,
          showType: null,
          snCode: null,
          blueTooth: null
        },
        // 表单参数
        form: {},
        videoForm: {},
        // 表单校验
        rules: {
          mac: [{
            required: true,
            message: "请输入设备物理地址",
            trigger: "blur"
          }, ],
          blueTooth: [{
            required: true,
            message: "请输入设备蓝牙名称",
            trigger: "blur"
          }, ],
          deviceId: [{
            required: true,
            message: "请选择设备型号",
            trigger: "blur"
          }, ]
        }
      };
    },
    created() {
      this.getList();
    },
    methods: {
      /** 查询设备列表列表 */
      getList() {
        this.loading = true;
        console.log(this.queryParams);
        listDevice(this.queryParams).then(response => {
          this.deviceList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
        listDeviceInfo().then(response => {
          this.deviceInfoList = response.rows;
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
          deviceId: null,
          mac: null,
          produceTime: null,
          produceTimeEnd: null,
          status: "0",
          addTime: null,
          updateTime: null,
          showType: null,
          snCode: null,
          videoUrl:null,
          blueTooth: null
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
        this.single = selection.length !== 1
        this.multiple = !selection.length
      },
      /** 新增按钮操作 */
      handleAdd() {
        this.reset();
        this.open = true;
        this.title = "添加设备列表";
      },
      /** 录制按钮操作 */
      handleRecord(row) {
         this.reset();
          this.recordOpen= true;
          this.videoRow=row;
      },
      logopen() {

        // 进入页面dom数后,开启摄像头
        // 这是定义是否启用音频,视频
        var constraints = {
          audio: true,
          video: {
            width: 1920,
            height: 1080
          },
          mimeType:'video/mp4',
          sampleRate: 96000,
          // 这是设置视频的宽度高度,我给的值是页面大小
        }
        // 这就开始调用设备摄像头了
        // mediaStream是媒体流,我们在录制是需要带上
        // < !--// RecordRTC(MediaStream || HTMLCanvasElement ||     HTMLVideoElement || HTMLElement, {});-->
        navigator.mediaDevices
          .getUserMedia(constraints)
          .then(mediaStream => {
            console.log('开启摄像头')
            // var video = document.querySelector('myCamera')
            this.video = this.$refs.myCamera
            this.video.srcObject = mediaStream
            this.recorder = RecordRTC(mediaStream)
            this.video.onloadedmetadata = e => {
              this.video.play()
            }
          })
          .catch(function(err) {
            console.log(err.name + ': ' + err.message)
          })
      },
      // 开始录制
      starting() {
        this.isStart = false
        this.recorder.startRecording()
        const id = this.videoRow.id
        getDevice(id).then(response => {
          this.videoForm = response.data;
          console.log(this.videoForm)
        });
      },
      // 结束录制并自动保存至本地
      stopping() {
        this.isStart = true
        this.recorder.stopRecording(() => {
          console.log(this.video.src, "111111")

          const downloadLink = document.createElement('a')
          downloadLink.href = URL.createObjectURL(this.recorder.getBlob())
          // 下面是定义文件名字
          var fileName="JDVideoFile/"+`${new Date().getTime()}`
          this.videoForm.videoUrl=fileName+".mp4"
            console.log(this.videoForm, "2222")
          downloadLink.download = fileName
          // this.recorder.save()
          // 点击a标签
          downloadLink.click()
          updateDevice(this.videoForm).then(response => {

            this.getList();
          });
        })
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getDevice(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改设备列表";
        });
      },
      /** 提交按钮 */
      submitForm() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            if (this.form.id != null) {
              updateDevice(this.form).then(response => {
                this.$modal.msgSuccess("修改成功");
                this.open = false;
                this.getList();
              });
            } else {
              addDevice(this.form).then(response => {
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
        this.$modal.confirm('是否确认删除设备列表编号为"' + ids + '"的数据项？').then(function() {
          return delDevice(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        const queryParams = this.queryParams;
        this.$modal.confirm('是否确认导出所有设备列表数据项？').then(() => {
          this.exportLoading = true;
          return exportDevice(queryParams);
        }).then(response => {
          this.$download.name(response.msg);
          this.exportLoading = false;
        }).catch(() => {});
      }
    }
  };
</script>
<style>
  .videoDialog{
   display: flex;
   flex-direction: column;
  }
  .openBtn{
    width: 100px;
    height: 30px;
    line-height: 30px;
    text-align: center;

  }
  .videoBtn{
    margin-top: 10px;
    width: 100px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    border: #1890FF 1px solid;
    border-radius: 5px;
  }
</style>
